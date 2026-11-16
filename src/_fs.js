/* ---------- หมวด File Structure (โครงสร้างไฟล์ · Flow · DesignOps Kit) ---------- */
DATA.sec.fs = {
  color: 'purple', icon: 'layers', title: 'File Structure', tag: 'โครงสร้างไฟล์ · Flow · DesignOps Kit',
  lede: 'จัดไฟล์ Figma และวาง Flow แบบเดียวกันทุกทีม เพื่อให้ dev และทีมอื่นเปิดไฟล์ของใครก็อ่านได้ทันที',
  docsHd: 'หัวข้อในหมวดนี้',
  docsLede: 'แนะนำให้อ่านเรียงจากซ้ายไปขวา',
  topics: [
    { id: 'fshow', icon: 'book', color: 'orange', t: 'วิธีการใช้งาน', d: '3 คำสั่ง ตั้งแต่วิเคราะห์จนตรวจ Flow', up: '16 พ.ย. 2026' },
    { id: 'fsfile', icon: 'folder', color: 'purple', t: 'โครงสร้างไฟล์ Figma', d: 'ลำดับหน้า · รหัสเมนู · สิ่งที่อยู่ในหน้างาน', up: '16 พ.ย. 2026' },
    { id: 'fsflow', icon: 'layers', color: 'blue', t: 'โครงสร้าง Flow', d: 'Section · Page Label · เส้น · สีแยกเคส · Note', up: '16 พ.ย. 2026' },
    { id: 'fskit', icon: 'box', color: 'green', t: 'DesignOps Kit', d: 'Library กลาง: Design QA · Deliver Kit · Flow Kit', up: '16 พ.ย. 2026' }
  ]
};

var FSW_A = ['a', 'ระบบทำ'], FSW_H = ['h', 'Designer ทำ'];

DATA.topic.fshow = {
  parent: 'fs', color: 'orange', icon: 'book',
  title: 'วิธีการใช้งาน', tag: 'Flow · 3 คำสั่ง',
  lede: 'วิเคราะห์ วาด และตรวจ Flow ให้ตรงโครงสร้างมาตรฐาน ด้วยคำสั่งใน Claude',
  blocks: [
    { k: 'kv', items: [
      { l: 'ใช้เมื่อ', v: 'เริ่มวาง Flow ของ feature ใหม่ หรือ<b>ตรวจ Flow ก่อนส่งงานให้ dev</b>' },
      { l: 'ผลลัพธ์', v: 'Flow ในไฟล์ Figma ที่มี<b>ป้ายจอ เส้น สีแยกเคส และ Note</b> ตามโครงสร้างมาตรฐาน' }
    ]},

    { k: 'h', t: 'ทำไมต้องมี' },
    { k: 'why', p: 'แต่ละคนวาง Flow คนละแบบ dev ต้องเดาว่าจอไหนต่อจากจอไหน และเคสผิดปกติอยู่ตรงไหน', g: 'ทุกทีมวาง Flow <b>โครงเดียวกัน</b> เปิดไฟล์ของใครก็อ่านได้ทันที', r: 'ใช้คู่กับ Handoff Checklist ข้อ 3 <b>วาง Flow ตามโครงสร้างมาตรฐาน</b>' },

    { k: 'h', t: 'เริ่มใช้งาน', d: 'พิมพ์คำสั่งใน Claude Code (design-brain) พร้อมลิงก์ Section หรือ page ของ Flow' },
    { k: 'code', t: '/flow-draw <ลิงก์ Figma ของ Flow>' },
    { k: 'note', t: '<b>พิมพ์ภาษาปกติได้</b> เช่น "วาง flow ให้หน่อย" หรือ "เช็ค flow ก่อนส่ง dev" <b>พร้อมลิงก์ Figma</b> ระบบจะเลือกคำสั่งให้ · ต้องเปิด Claude ใน design-brain' },
    { k: 'kv', items: [
      { l: 'ต้องมี', v: '<b>Figma MCP</b> (ติดตั้งด้วย <code>/mcp-setup</code>) · ไฟล์งาน<b>เปิดใช้ Library DesignOps Kit</b>' },
      { l: 'เพิ่มเติม', v: '<b>PRD หรือ Jira ticket</b> เพื่อใช้เขียน Note ตามเงื่อนไขจริง' }
    ]},

    { k: 'h', t: '4 ขั้นตอน', d: 'ระบบทำ 3 ขั้นด้วย 3 คำสั่ง Designer ยืนยัน Note · ใช้เฉพาะขั้นที่ต้องการได้' },
    { k: 'srow', n: 1, t: 'วิเคราะห์ Flow', who: [FSW_A], dl: [
        ['คำสั่ง', '<code>/flow-analysis</code>'],
        ['ระบบทำ', 'สรุป Happy path · Edge case · Pain point ของ Role จากข้อมูลใน design-brain'],
        ['ผลลัพธ์', 'รายการจอและเคสที่ Flow ควรมี เป็นข้อความในแชท ไม่แตะไฟล์ Figma'],
        ['ข้ามได้', 'หากรู้แล้วว่า Flow ต้องมีจออะไรบ้าง']
      ] },
    { k: 'srow', n: 2, t: 'วาง Flow', who: [FSW_A, ['h', 'Designer เลือก']], dl: [
        ['คำสั่ง', '<code>/flow-draw</code>'],
        ['ระบบทำ', '<ul><li>วาง <b>Section Label</b> และ <b>Page Label</b> (รหัสจอ + ชื่อจอ) เหนือทุกจอ</li><li>ลากเส้นพร้อม Trigger · <b>เส้นทึบ</b> ไปหน้าอื่น · <b>เส้นประ</b> อยู่หน้าเดิม</li><li>แยกเคส Validate (แดง) และ Empty (เทา) เป็นแถวใต้ Flow หลัก</li><li>ร่าง Note ใต้จอที่มีเงื่อนไข ติดป้าย <code>[AI draft - รอยืนยัน]</code></li></ul>'],
        ['ระบบถาม', 'ลำดับจอ หากยังไม่ได้เรียงไว้'],
        ['ระบบไม่ย้าย', 'จอหรือ Frame ที่ Designer วางไว้แล้ว']
      ], img: { src: 'IMG_FSFLOW_SRC', alt: 'ตัวอย่าง Flow ที่วางตามโครงสร้างมาตรฐาน', cap: 'ผลลัพธ์ที่ได้ (ตัวอย่าง)' } },
    { k: 'srow', n: 3, t: 'ตรวจ Flow', who: [FSW_A], dl: [
        ['คำสั่ง', '<code>/flow-map</code>'],
        ['ระบบทำ', '<ul><li>ตรวจ State ที่ขาด เส้นที่ไม่มี Trigger และจอที่เข้าถึงไม่ได้</li><li>ตรวจ <b>6 ข้อของโครงสร้าง Flow</b> เป็น Pass / Fail / N/A พร้อมตำแหน่ง</li><li>สร้างจอ State ที่ขาดในหน้า AI Draft (เฉพาะที่ Designer เลือก)</li></ul>'],
        ['ผลลัพธ์', 'ใช้ตอบ Handoff Checklist ข้อ 3 ใน Deliver Card']
      ] },
    { k: 'srow', n: 4, t: 'ยืนยัน Note', who: [FSW_H], mine: true, dl: [
        ['ดำเนินการที่', 'Note ใต้จอใน Figma'],
        ['สิ่งที่ทำ', 'ตรวจเนื้อหา แก้ให้ตรงเงื่อนไขจริง แล้วลบป้าย <code>[AI draft - รอยืนยัน]</code> · Note ที่ยังมีป้าย = Flow ยังไม่พร้อมส่ง']
      ] },

    { k: 'h', t: 'สิ่งที่ระบบไม่ทำแทน' },
    { k: 'nolist', items: [
      '<b>ไม่ย้ายหรือจัดเรียง</b> จอที่ Designer วางไว้แล้ว',
      '<b>ไม่เดาเงื่อนไขใน Note</b> · ข้อที่ไม่มีที่มาจะเขียนเป็นคำถามไว้แทน',
      '<b>ไม่ลบป้าย AI draft</b> แทน Designer'
    ]},

    { k: 'h', t: 'คำถามที่พบบ่อย' },
    { k: 'faq', items: [
      { q: 'Flow ที่วาดไว้แล้วต้องแก้ตามมาตรฐานใหม่ทั้งหมดหรือไม่', a: 'ไม่ต้องแก้ย้อนหลัง ให้ปรับเมื่อกลับไปแก้ Flow นั้น หรือก่อนส่งงานรอบถัดไป' },
      { q: 'ระบบแจ้งว่า import component ไม่ได้', a: 'ไฟล์งานยังไม่เปิดใช้ Library · Figma → Assets → Libraries → เปิดใช้ <b>[Master] DesignOps Kit</b>' },
      { q: 'เคส Loading หรือไม่มีสิทธิ์ใช้สีอะไร', a: 'สีเทา (Empty) เหมือนเคสไม่มีข้อมูล · สีแดงใช้กับ Validate และ Error เท่านั้น' }
    ]}
  ]
};

DATA.topic.fsfile = {
  parent: 'fs', color: 'purple', icon: 'folder',
  title: 'โครงสร้างไฟล์ Figma', tag: 'ลำดับหน้า · รหัสเมนู · หน้างาน',
  lede: 'ทุกไฟล์งานเรียงหน้าแบบเดียวกัน ผู้เปิดไฟล์จึงรู้ทันทีว่างานแต่ละเมนูอยู่ที่ไหน',
  blocks: [
    { k: 'kv', items: [
      { l: 'ใช้เมื่อ', v: 'เริ่มไฟล์งานใหม่ หรือจัดไฟล์เดิม<b>ก่อนส่งงานให้ dev</b>' },
      { l: 'ต้นแบบ', v: 'ไฟล์ MICA Revamp – Student' }
    ]},

    { k: 'h', t: 'ลำดับหน้าในไฟล์' },
    { k: 'table', head: ['ลำดับ', 'หน้า', 'ใช้ทำอะไร'], rows: [
      ['1', '<b>🖼️ Cover</b>', 'หน้าปกของไฟล์'],
      ['2', '<b>ชื่อ Product - Master flow · Menu Mapping</b><small>เช่น Mica Student - Master flow</small>', 'ภาพรวม Flow ของทั้ง Product · การเทียบเมนูเดิม → ใหม่'],
      ['3', '<b>หัวหมวดตาม Role</b><small>เช่น 🧡 Student</small>', 'หน้าคั่นหมวด ไม่มีเนื้อหา'],
      ['4', '<b>รหัสเมนู ชื่อเมนู</b><small>เช่น ST-01 Landing page</small>', 'หัวกลุ่มเมนู · รหัส = ตัวย่อ Role + เลขเมนู'],
      ['5', '<b>✏️ ลำดับ. ชื่อหน้า</b><small>เช่น ✏️ 2. Student Overview</small>', 'หน้างานภายใต้เมนูนั้น · Flow และ Deliver Card อยู่ในหน้านี้'],
      ['6', '<b>🧩 Local Components · 📑 Page Components</b>', 'แยก Frame ตาม Feature เช่น Local Components · Authentication · ตั้งชื่อ component <code>_Prebuilt / หมวด / ชื่อ</code>'],
      ['7', '<b>Design Space - ชื่อ Designer</b>', 'พื้นที่ทำงานส่วนตัว 1 หน้าต่อ 1 คน (ไม่ใช่งานที่ส่งมอบ)'],
      ['8', '<b>🗑️ Archived</b>', 'ของที่เลิกใช้แล้ว']
    ]},
    { k: 'note', t: '<b>หน้าใต้หัวหมวดให้เว้นวรรคหน้าชื่อ</b> เพื่อให้รายชื่อหน้าใน Figma อ่านเป็นกลุ่ม · หน้าชื่อ <code>---</code> ใช้คั่นระหว่างกลุ่มเมนู' },

    { k: 'h', t: 'ในหน้างาน', d: 'หน้า ✏️ ของแต่ละเมนู' },
    { k: 'table', head: ['องค์ประกอบ', 'กติกา'], rows: [
      ['<b>Section</b>', '1 Flow = 1 Section ตั้งชื่อ <code>ชื่อ Flow · Role</code> เช่น Identity Verification · Student'],
      ['<b>หน้าจอ</b>', 'เป็น Instance ของ Page component เสมอ ไม่ห่อด้วย Frame และไม่แคปภาพมาวาง'],
      ['<b>Deliver Card</b>', 'วางเหนือ Section ที่ส่งมอบ 1 ใบต่อ 1 งาน · ดูหมวด Deliver to Dev'],
      ['<b>Ready for dev</b>', 'Section ที่ส่งมอบแล้ว กด Mark as ready for dev ใน Dev Mode']
    ]},

    { k: 'h', t: 'ไฟล์ Design System' },
    { k: 'p', t: 'หน้าที่ชื่อมี <b>✅</b> = ส่งมอบแล้ว dev หยิบไปใช้ได้ · ไม่มี ✅ = อยู่ระหว่างทำ' }
  ]
};

DATA.topic.fsflow = {
  parent: 'fs', color: 'blue', icon: 'layers',
  title: 'โครงสร้าง Flow', tag: 'Section · Page Label · เส้น · สีแยกเคส',
  lede: 'ทุกคนที่วาง Flow ใช้โครงเดียวกัน ทีมปรับได้เฉพาะความละเอียดของ Annotation ไม่ใช่โครง',
  blocks: [
    { k: 'img', src: 'IMG_FSFLOW_SRC', alt: 'ตัวอย่าง Flow 3 แถว: Flow หลักสีเขียว แถว Validate สีแดง และแถว Empty สีเทา พร้อม Page Label และ Note', cap: 'ตัวอย่าง Flow (บางส่วน) · แถวบน Flow หลัก · แถวกลาง Validate · แถวล่าง Empty · ดูเต็มที่ Flow Kit › Example Flow' },

    { k: 'h', t: 'สิ่งที่ต้องมี 6 อย่าง' },
    { k: 'table', head: ['#', 'สิ่งที่ต้องมี', 'ใช้อะไร'], rows: [
      ['1', '<b>หัวกลุ่ม + ชื่อ Flow ย่อย</b>', 'Headline · Section Label'],
      ['2', '<b>ป้ายเหนือทุกจอ = รหัสจอ + ชื่อจอ</b><small>เช่น AS1.4 · ยังให้คะแนนไม่ครบ · กด ส่งผลตรวจ</small>', 'Page Label'],
      ['3', '<b>เส้นทุกเส้นมี Trigger กำกับ</b><small>เส้นทึบ = ไปหน้าอื่น · เส้นประ = อยู่หน้าเดิม</small>', 'Connector ตาม /flow-draw'],
      ['4', '<b>Note ใต้จอที่มีเงื่อนไข</b><small>สิ่งที่ตั้งใจไม่แสดงต้องระบุว่า "ไม่แสดง"</small>', 'Description (Type = Note)'],
      ['5', '<b>State พื้นฐาน</b><small>Default · Loading · Error เมื่อมีการโหลดหรือประมวลผล</small>', '-'],
      ['6', '<b>แยกเคสด้วยสี</b> ไม่ปนกับ Flow หลัก', 'สีของ Section Label / Page Label']
    ]},
    { k: 'warn', t: '<b>ความว่างเปล่าในแบบถูกอ่านว่าตั้งใจเสมอ</b> · ไม่มี Note = dev เข้าใจว่าไม่มีเงื่อนไข' },

    { k: 'h', t: 'สีแยกเคส' },
    { k: 'img', src: 'IMG_FSCASE_SRC', alt: 'Page Label 3 สี: เขียว Flow หลัก แดง Validate และ Error เทา สถานะของระบบและข้อมูล', cap: 'ประเภทเคสและสี' },
    { k: 'note', t: 'เคสอยู่<b>กลุ่มเดียวกับ Flow หลัก</b> แต่แยกเป็นแถวใหม่ด้านล่าง · Validate แยกจอที่กด กับจอที่แสดงข้อความแจ้งเตือนเป็นคนละจอ' },

    { k: 'h', t: 'รหัสจอ' },
    { k: 'table', head: ['ส่วน', 'กติกา'], rows: [
      ['<b>ตัวอักษรย่อ</b>', '2 ตัวต่อ feature เช่น AS ตรวจงาน · RP รอประกาศผล'],
      ['<b>เลขกลุ่ม.ลำดับ</b>', 'กลุ่มใหม่ใช้เลขถัดไปเสมอ ไม่เรียงเลขใหม่ เพราะรหัสถูกอ้างใน PRD · Jira'],
      ['<b>โยงไปจอที่อยู่ไกล</b>', 'ใช้ Link pill ระบุรหัสจอปลายทาง แทนการลากเส้นยาว']
    ]},

    { k: 'h', t: 'ระยะห่าง' },
    { k: 'p', t: 'จอที่มีเส้นเชื่อมห่าง <b>700</b> · State ของหน้าเดียวกันห่าง <b>200</b> · กลุ่มห่างกัน <b>200</b>' },

    { k: 'link', items: [
      { icon: 'doc', color: 'blue', t: 'Flow Spec · design-brain', d: 'มาตรฐานฉบับเต็ม', to: DB + '/blob/main/wiki/shared/flow-spec.md', up: '16 พ.ย. 2026' },
      { icon: 'frame', color: 'green', t: 'Flow Kit · Figma', d: 'Onboard (วิธีใช้) · Example Flow', to: 'https://www.figma.com/design/JB7nZD4KBOXX8q5QW3mucJ/-Master--DesignOps-Kit?node-id=2105-751', up: 'DesignOps Kit' }
    ]}
  ]
};

DATA.topic.fskit = {
  parent: 'fs', color: 'green', icon: 'box',
  title: 'DesignOps Kit', tag: 'Library กลาง · 3 Kit',
  lede: 'เครื่องมือของ DesignOps รวมอยู่ใน Library เดียว แต่ละ Kit มีหน้า Onboard (วิธีใช้) และ Example (ตัวอย่าง)',
  blocks: [
    { k: 'link', items: [
      { icon: 'frame', color: 'green', t: '[Master] DesignOps Kit · Figma', d: 'Component ทุก Kit อยู่หน้า Component แยก Section', to: 'https://www.figma.com/design/JB7nZD4KBOXX8q5QW3mucJ', up: '16 พ.ย. 2026' }
    ]},
    { k: 'table', head: ['Kit', 'ใช้ทำอะไร', 'Component หลัก'], rows: [
      ['<b>Design QA</b>', 'เทียบงาน dev กับ design และบันทึกจุดที่ไม่ตรง', 'Board QA · titleNotes · zone · Comment'],
      ['<b>Deliver Kit</b>', 'ส่งมอบงานให้ dev พร้อมหลักฐานการตรวจ', 'Deliver Card · Check Row · Audit Chip'],
      ['<b>Flow Kit</b>', 'วาง Flow ตามโครงสร้างมาตรฐาน', 'Headline · Section Label · Page Label · Description']
    ]},
    { k: 'warn', t: '<b>เปิดใช้ Library</b> · Figma → Assets → Libraries → เปิดใช้ <b>[Master] DesignOps Kit</b>' },
    { k: 'note', t: 'ไฟล์งานให้<b>เชื่อม Library</b> ไม่ต้อง duplicate ไฟล์ DesignOps Kit · ไฟล์ที่เชื่อมแล้วกด Update เมื่อมีการ publish ใหม่' }
  ]
};
