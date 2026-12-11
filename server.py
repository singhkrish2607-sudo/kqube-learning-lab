import csv
import hashlib
import json
import os
import zipfile
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse
from xml.sax.saxutils import escape as xml_escape

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
JSON_PATH = os.path.join(BASE_DIR, "signups.json")
CSV_PATH = os.path.join(BASE_DIR, "signups.csv")
XLSX_PATH = os.path.join(BASE_DIR, "signups.xlsx")
PORT = 8765


def hash_password(pw: str) -> str:
    return hashlib.sha256(pw.encode("utf-8")).hexdigest()


def load_records() -> list:
    if not os.path.exists(JSON_PATH):
        return []
    try:
        with open(JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def col_letter(idx: int) -> str:
    """Convert 1-based column index to Excel column letters (1 -> A, 2 -> B...)."""
    res = ""
    while idx > 0:
        idx, rem = divmod(idx - 1, 26)
        res = chr(65 + rem) + res
    return res


def write_xlsx(rows: list, path: str) -> None:
    """Write a valid OpenXML .xlsx workbook using only Python's standard library."""
    content_types = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-openxmlformats-officedocument.package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>"""
    # Note: standard rels content type
    content_types = content_types.replace(
        "application/vnd.openxmlformats-openxmlformats-officedocument.package.relationships+xml",
        "application/vnd.openxmlformats-package.relationships+xml",
    )

    rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""

    workbook = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="SignUps" sheetId="1" r:id="rId1"/>
  </sheets>
</workbook>"""

    wb_rels = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>"""

    styles = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2">
    <font><sz val="11"/><name val="Calibri"/></font>
    <font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
  </fonts>
  <fills count="3">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1D4ED8"/></patternFill></fill>
  </fills>
  <borders count="1">
    <border><left/><right/><top/><bottom/><diagonal/></border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
  </cellXfs>
</styleSheet>"""

    sheet_rows = []
    for r_idx, row in enumerate(rows, start=1):
        cells = []
        style_attr = ' s="1"' if r_idx == 1 else ""
        for c_idx, val in enumerate(row, start=1):
            ref = f"{col_letter(c_idx)}{r_idx}"
            text = xml_escape("" if val is None else str(val))
            cells.append(f'<c r="{ref}" t="inlineStr"{style_attr}><is><t>{text}</t></is></c>')
        sheet_rows.append(f'<row r="{r_idx}">{"".join(cells)}</row>')

    sheet_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">\n'
        '  <cols>\n'
        '    <col min="1" max="1" width="22" customWidth="1"/>\n'
        '    <col min="2" max="2" width="24" customWidth="1"/>\n'
        '    <col min="3" max="3" width="28" customWidth="1"/>\n'
        '    <col min="4" max="4" width="18" customWidth="1"/>\n'
        '    <col min="5" max="5" width="24" customWidth="1"/>\n'
        '  </cols>\n'
        f'  <sheetData>{"".join(sheet_rows)}</sheetData>\n'
        "</worksheet>"
    )

    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types)
        zf.writestr("_rels/.rels", rels)
        zf.writestr("xl/workbook.xml", workbook)
        zf.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        zf.writestr("xl/styles.xml", styles)
        zf.writestr("xl/worksheets/sheet1.xml", sheet_xml)


def sync_files(records: list) -> None:
    with open(JSON_PATH, "w", encoding="utf-8") as f:
        json.dump(records, f, indent=2)

    headers = ["User ID", "Full Name / Username", "Email", "Phone Number", "Signed Up At"]
    table_rows = [headers] + [
        [r.get("id", ""), r.get("name", ""), r.get("email", ""), r.get("phone", ""), r.get("created_at", "")]
        for r in records
    ]

    with open(CSV_PATH, "w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerows(table_rows)

    write_xlsx(table_rows, XLSX_PATH)


class SqlLabHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def send_json(self, status: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self.send_json(200, {"ok": True, "excelFile": "signups.xlsx"})
            return
        if parsed.path == "/api/signups":
            records = load_records()
            safe = [
                {
                    "id": r.get("id"),
                    "name": r.get("name"),
                    "email": r.get("email"),
                    "phone": r.get("phone"),
                    "created_at": r.get("created_at"),
                }
                for r in records
            ]
            self.send_json(200, {"ok": True, "signups": safe})
            return
        if parsed.path == "/api/download-excel":
            records = load_records()
            sync_files(records)
            with open(XLSX_PATH, "rb") as f:
                data = f.read()
            self.send_response(200)
            self.send_header(
                "Content-Type",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            )
            self.send_header("Content-Disposition", 'attachment; filename="signups.xlsx"')
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        try:
            body = self.read_json_body()
        except Exception:
            self.send_json(400, {"ok": False, "error": "Invalid JSON body"})
            return

        if parsed.path == "/api/signup":
            name = (body.get("name") or "").strip()
            email = (body.get("email") or "").strip().lower()
            phone = (body.get("phone") or "").strip()
            password = body.get("password") or ""

            if not name:
                self.send_json(400, {"ok": False, "error": "Username / Full Name is required."})
                return
            if not email and not phone:
                self.send_json(400, {"ok": False, "error": "Please enter either an Email or a Phone Number (any one required)."})
                return
            if len(password) < 4:
                self.send_json(400, {"ok": False, "error": "Password must be at least 4 characters."})
                return

            records = load_records()
            for r in records:
                if email and r.get("email") == email:
                    self.send_json(409, {"ok": False, "error": "An account with this email already exists. Please log in."})
                    return
                if phone and r.get("phone") == phone:
                    self.send_json(409, {"ok": False, "error": "An account with this phone number already exists. Please log in."})
                    return

            user_rec = {
                "id": body.get("id") or f"user_{int(datetime.now().timestamp() * 1000)}",
                "name": name,
                "email": email,
                "phone": phone,
                "password_hash": hash_password(password),
                "created_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            }
            records.append(user_rec)
            sync_files(records)
            self.send_json(200, {
                "ok": True,
                "excelFile": "signups.xlsx",
                "user": {
                    "id": user_rec["id"],
                    "name": user_rec["name"],
                    "email": user_rec["email"],
                    "phone": user_rec["phone"],
                    "created_at": user_rec["created_at"],
                },
            })
            return

        if parsed.path == "/api/login":
            identifier = (body.get("identifier") or "").strip().lower()
            password = body.get("password") or ""
            if not identifier or not password:
                self.send_json(400, {"ok": False, "error": "Enter your Email / Phone Number and Password."})
                return

            pw_hash = hash_password(password)
            records = load_records()
            for r in records:
                matches_id = (
                    (r.get("email") and r.get("email").lower() == identifier)
                    or (r.get("phone") and r.get("phone").lower() == identifier)
                    or (r.get("name") and r.get("name").lower() == identifier)
                )
                if matches_id:
                    if r.get("password_hash") == pw_hash:
                        self.send_json(200, {
                            "ok": True,
                            "user": {
                                "id": r["id"],
                                "name": r["name"],
                                "email": r.get("email", ""),
                                "phone": r.get("phone", ""),
                                "created_at": r.get("created_at", ""),
                            },
                        })
                        return
                    self.send_json(401, {"ok": False, "error": "Incorrect password. Please try again."})
                    return

            self.send_json(404, {"ok": False, "error": "No account found with that Email or Phone Number. Please Sign Up first."})
            return

        self.send_json(404, {"ok": False, "error": "Unknown API endpoint"})


if __name__ == "__main__":
    if not os.path.exists(XLSX_PATH):
        sync_files(load_records())
    server = ThreadingHTTPServer(("0.0.0.0", PORT), SqlLabHandler)
    print(f"KQube Learning Lab server running at http://localhost:{PORT} (saving signups to {XLSX_PATH})")
    server.serve_forever()
