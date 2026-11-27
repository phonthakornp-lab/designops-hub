/* ---------- เนื้อหาหมวดส่งงานให้ Dev (อยู่ในเว็บ ไม่ลิงก์ออก) ---------- */
DATA.sec.dv.docsHd = 'สิ่งที่ควรทราบ';
DATA.sec.dv.docsLede = 'แนะนำให้อ่านเรียงจากซ้ายไปขวา';
DATA.sec.dv.topics = [
  { id: 'dvhow', icon: 'book',   color: 'orange', t: 'วิธีการใช้งาน', d: '7 ขั้นตอน พร้อมภาพผลลัพธ์', up: 'playbook เต็ม' },
  { id: 'dvcl',  icon: 'check',  color: 'green',  t: 'Checklist 5 ข้อ', d: 'ความหมายและที่มาของแต่ละข้อ', up: '5 ข้อ · 16 พ.ย. 2026' },
  { id: 'dvkit', icon: 'frame',  color: 'blue',   t: 'Deliver Card (Figma)', d: 'องค์ประกอบการ์ดส่งมอบและผู้รับผิดชอบ', up: 'v2 · 16 พ.ย. 2026' },
  { id: 'dvrat', icon: 'target', color: 'purple', t: 'Design Rationale', d: 'เหตุผลการออกแบบพร้อมหลักฐาน', up: '/rationale · 3 ตัวอย่างจริง' }
];
DATA.sec.dv.tools = ['deliver-kit', 'ds-audit', 'handoff'];

var DVCHAT1 = '<div class="cm"><div class="ct">ขั้น 1/7 · ตรวจไฟล์ My Course</div>' +
  '<div class="cmeta">ตรวจที่ master 5 ตัวในหน้า Design Space - My Course</div>' +
  '<div class="cg r">ต้องแก้ไข 3 รายการ</div>' +
  '<table><thead><tr><th>ตำแหน่ง</th><th>ที่พบ</th><th>ค่าที่ควรเป็น</th></tr></thead><tbody>' +
  '<tr><td>Empty › "ยังไม่พบคอร์สเรียน"</td><td><span class="sw"></span>#000000</td><td><code class="tok">Text/Primary</code></td></tr>' +
  '<tr><td>Tablet › Navbar</td><td>detach</td><td>swap เป็น instance <code class="tok">Navbar</code></td></tr>' +
  '<tr><td>Frame 1597884708 +7</td><td>ชื่อ default</td><td>ตั้งชื่อตามหน้าที่</td></tr>' +
  '</tbody></table>' +
  '<div class="cg y">ต้องยืนยัน 2 รายการ → ตอบในขั้น 4</div>' +
  '<div class="cg g">ไม่นับรวม: Navbar ขาว 80% (ค่าเดียวกับ Design System) · ลาย card · status bar</div>' +
  '<div class="tip">แนะนำให้แก้ก่อน: สีข้อความ (1 จุด)</div></div>';

var DVCHAT2 = '<div class="cm"><div class="ct">ขั้น 2/7 · เลือกรายการที่ต้องการแก้ไข<span class="ex">ตัวอย่าง</span></div>' +
  '<div class="cmeta">เลือกได้หลายรายการ</div><div class="opts">' +
  '<div class="opt on"><span class="bx"></span><span><b>สีข้อความ</b> #000000 → <code class="tok">Text/Primary</code><small>1 จุด</small></span></div>' +
  '<div class="opt"><span class="bx"></span><span><b>Navbar Tablet</b> swap กลับเป็น instance<small>ต้องตั้งค่า property ใหม่ เช่น tab ที่ active</small></span></div>' +
  '<div class="opt on"><span class="bx"></span><span><b>ชื่อ layer</b> 8 ชื่อ<small>ระบบเสนอชื่อให้ตรวจสอบก่อนเปลี่ยน</small></span></div>' +
  '<div class="opt"><span class="bx"></span><span><b>ข้าม</b> แก้ไขภายหลัง</span></div></div></div>';

var WA = ['a', 'ระบบทำ'], WH = ['h', 'Designer ทำ'];

DATA.topic.dvhow = {
  parent: 'dv', color: 'orange', icon: 'book',
  title: 'วิธีการใช้งาน', tag: 'Deliver Kit · 7 ขั้น',
  lede: 'ตรวจงานก่อนส่ง dev และบันทึกผลในไฟล์ Figma ด้วยคำสั่ง /deliver-kit โดยระบบจะดำเนินการทีละขั้น',
  blocks: [
    { k: 'kv', items: [
      { l: 'ใช้เมื่อ', v: 'ออกแบบเสร็จแล้ว <b>ก่อนส่งงานให้ dev</b>' },
      { l: 'ผลลัพธ์', v: '<b>Deliver Card</b> เหนือ Section ของงาน แสดง<b>ความพร้อมและรายการค้าง</b>' }
    ]},

    { k: 'h', t: 'ทำไมต้องมี' },
    { k: 'why', p: 'ส่งเพียงลิงก์ Figma ไม่มีการตรวจความครบถ้วน dev ต้องตีความ<b>กรณีที่ไม่ได้ออกแบบ</b>เอง เช่น หน้า error หรือข้อความยาวเกิน', g: 'ตรวจความครบ<b>ก่อนส่ง</b> และให้ dev เห็นในไฟล์ว่างานพร้อมแค่ไหน อะไรยังค้าง', r: 'Checklist 5 ข้อครอบคลุม <b>10 ปัญหา</b>ที่หลุดถึงขั้น QA ของ B2C App' },
    { k: 'ba',
      no:  { t: 'แบบเดิม', items: ['ส่งลิงก์ Figma ให้ dev', 'ไม่มีการตรวจความครบถ้วน', '<b>dev ตีความเอง</b>ในกรณีที่ไม่ได้ออกแบบ', 'พบเป็น bug ในขั้น QA'] },
      yes: { t: 'ใช้ Deliver Kit', items: ['ระบบตรวจไฟล์ก่อนส่ง', 'ตรวจตาม <b>Checklist 5 ข้อ</b>', 'พบสิ่งที่ขาด<b>ก่อน dev เริ่มงาน</b>', 'dev เห็นสถานะงานในไฟล์'] } },
    { k: 'warn', t: '<b>กรณี B2C App</b> · QA พบ 10 ปัญหาจาก design ไม่ครบ เช่น ปุ่มถูกแถบล่าง Android บัง และจุดที่ dev ตอบว่า <b>"ตามดีไซน์ ไม่มีการแสดง"</b> · Checklist พัฒนาจากกรณีเหล่านี้' },

    { k: 'h', t: 'ผลลัพธ์: Deliver Card', d: 'การ์ดใบเดียววางเหนือ Section ของงาน · แถบหัวเปลี่ยนสีตาม Status' },
    { k: 'ovw', img: { src: 'IMG_DVPAGE_SRC', alt: 'Deliver Card สถานะ Ready for Dev มีส่วน Design Audit, Handoff Checklist 5 ข้อ และ Handoff Details', cap: 'Deliver Card (ตัวอย่าง)' },
      parts: [
        { t: 'Status', who: [['h', 'Designer กด']], d: 'สถานะงาน · Ready for Dev = dev เริ่มงานได้' },
        { t: 'Design Audit', who: [['a', 'ระบบเขียน']], d: 'ผลตรวจรายหมวด รายการที่แก้ไขแล้วและคงค้าง' },
        { t: 'Handoff Checklist', who: [['h', 'Designer ติ๊ก']], d: '5 ข้อ · ข้อที่ยังไม่ผ่านต้องระบุเหตุผล' },
        { t: 'Handoff Details', who: [['a', 'ระบบ'], ['h', 'Designer']], d: 'Jira ticket · Figma link · Notes' }
      ] },

    { k: 'h', t: 'เริ่มใช้งาน', d: 'พิมพ์คำสั่งใน Claude Code (design-brain) พร้อมลิงก์ page หรือ frame ของงานรอบนี้ · จบแต่ละขั้นให้พิมพ์ "ต่อ"' },
    { k: 'code', t: '/deliver-kit <ลิงก์ Figma ของงาน>' },
    { k: 'kv', items: [
      { l: 'ต้องมี', v: '<b>Figma MCP</b> (ติดตั้งด้วย <code>/mcp-setup</code>) · <b>Platform</b> ที่ส่งรอบนี้' },
      { l: 'เพิ่มเติม', v: '<b>Jira ticket</b> เพื่อเทียบกับ AC' }
    ]},

    { k: 'h', t: '7 ขั้นตอน', d: 'ระบบทำ 3 ขั้นแรก Designer ทำ 4 ขั้นหลัง · <b>ปิด chat แล้วทำต่อได้ด้วยคำสั่งเดิม</b>' },
    { k: 'flow', svg: FLOW_DV, cap: 'ภาพรวม 7 ขั้นตอน' },

    { k: 'srow', n: 1, t: 'ตรวจไฟล์', who: [WA], dl: [
        ['สิ่งที่ตรวจ', '<ul><li><b>Hardcode</b> สีหรือฟอนต์ที่ไม่ใช้ token / style</li><li><b>Detach</b> component ที่แยกจาก Design System</li><li><b>ชื่อ layer ค่า default</b> เช่น Frame 1597884708</li></ul>'],
        ['ผลลัพธ์', 'ตารางระบุ <b>ตำแหน่ง · สิ่งที่พบ · ค่าที่ควรเป็น</b>'],
        ['ค่าที่ควรเป็น', 'อ้างอิง token ที่ใช้กับค่าเดียวกันในไฟล์ หากไม่มี ระบบแจ้งว่า "ยังไม่มี token"']
      ], html: DVCHAT1, cap: 'ผลจริงของหน้า My Course' },

    { k: 'srow', n: 2, t: 'แก้ไข', who: [WA, ['h', 'Designer เลือก']], dl: [
        ['ระบบถาม', 'รายการให้เลือก (หลายข้อได้) พร้อม<b>ค่าเดิมและค่าใหม่</b>'],
        ['ก่อนแก้ไข', 'บันทึก version ใน Figma (File → Save to version history)'],
        ['หลังแก้ไข', 'ระบบตรวจซ้ำ หากหน้าตาเปลี่ยน ระบบจะหยุดและแจ้ง'],
        ['ข้ามได้', 'หากต้องการแก้ไขเองภายหลัง']
      ], html: DVCHAT2, cap: 'ตัวอย่างรายการให้เลือก' },

    { k: 'srow', n: 3, t: 'วาง Deliver Card', who: [WA], dl: [
        ['ระบบถาม', 'ยืนยันก่อนวางการ์ดเหนือ Section ของงาน'],
        ['ระบบทำ', 'วางการ์ด (Draft · 0/5) และบันทึกผลในส่วน <b>Design Audit</b> พร้อมกรอกชื่องาน Jira ticket และ Figma link'],
        ['การอ่านผล', '<ul><li><b>ผลรวม</b> Passed หรือรายการที่ต้องแก้</li><li><b>Badge 4 หมวด</b> Detached · Color · Spacing · Typography</li><li><b>คงค้าง / ต้องถาม</b> ประเด็นที่ Designer ต้องตอบในขั้น 4</li></ul>']
      ], img: { src: 'IMG_DVAUDIT_SRC', alt: 'ส่วน Design Audit ของการ์ด แสดง Passed และ badge 4 หมวดเป็น 0', cap: 'ส่วน Design Audit (ตัวอย่าง)' } },

    { k: 'srow', n: 4, t: 'ตอบคำถาม', who: [WH], mine: true, dl: [
        ['ดำเนินการที่', 'Chat'],
        ['ตัวอย่าง', '"ไม่มีหน้า error ตั้งใจหรือไม่" → "ใช้หน้า error กลางของแอป" · ระบบอัปเดตส่วน Design Audit']
      ] },

    { k: 'srow', n: 5, t: 'ติ๊ก Handoff Checklist', who: [WH], mine: true, dl: [
        ['ดำเนินการที่', 'Deliver Card ติ๊กเฉพาะข้อที่ครบแล้ว'],
        ['ข้อที่ยังไม่ผ่าน', 'เปิด <b>Reason?</b> แล้วระบุเหตุผล เช่น Responsive จะดำเนินการในรอบถัดไป · ระบบสรุปผลตรวจที่เกี่ยวกับแต่ละข้อให้ก่อนติ๊ก']
      ], extra: '<div class="bub"><div class="bh">ตัวอย่างข้อความจากระบบ</div><p>ติ๊กแล้ว 3/5 ข้อ 4 ยังไม่ติ๊กและยังไม่ระบุเหตุผล</p><p>พิมพ์ "ต่อ" เพื่อไปขั้นถัดไป</p></div>',
      img: { src: 'IMG_DVCHECK_SRC', alt: 'Handoff Checklist 5 ข้อ ติ๊กแล้ว 4 ข้อ ข้อ Breakpoint ระบุเหตุผล', cap: 'ติ๊กแล้ว 4/5 พร้อมเหตุผลของข้อที่ยังไม่ผ่าน' } },

    { k: 'srow', n: 6, t: 'เขียน Notes', who: [WH], mine: true, dl: [
        ['ดำเนินการที่', 'ส่วน Handoff Details ของการ์ด'],
        ['ระบบกรอกให้', 'Jira ticket และ Figma link'],
        ['Notes', 'สิ่งที่ dev ต้องระวัง · ผู้รับงานและ Sprint ดูได้จาก Jira ticket']
      ], img: { src: 'IMG_DVFORM_SRC', alt: 'ส่วน Handoff Details มี Jira ticket, Figma link และ Notes', cap: 'Handoff Details (ตัวอย่าง)' } },

    { k: 'srow', n: 7, t: 'เปลี่ยน Status', who: [['h', 'Designer กด']], mine: true, dl: [
        ['ดำเนินการที่', 'เลือก Deliver Card → แผงขวา → ค่า Status · และ Mark as ready for dev ที่ Section ใน Dev Mode'],
        ['การเลือก', '<b>Ready for Dev</b> ส่งมอบแล้ว dev เริ่มพัฒนาได้<br><b>Changes Requested</b> ต้องแก้ไขตาม Feedback ก่อนส่งมอบอีกครั้ง<br><b>In Review</b> รอรีวิวภายในทีม<br><b>Draft</b> อยู่ระหว่างออกแบบ']
      ], extra: '<div class="snote">หากจำเป็นต้องส่งทั้งที่มีรายการค้าง ให้ระบุเหตุผลในข้อนั้น และเขียนใน Notes</div>',
      img: { src: 'IMG_DVSTATUS_SRC', alt: 'Deliver Card 4 สถานะ Draft, Ready for Dev, In Review และ Changes Requested', cap: 'Status 4 แบบ · การ์ดใหม่เริ่มที่ Draft' } },

    { k: 'h', t: 'หลังกด Ready for Dev', d: 'ขั้นสุดท้ายของ process ที่ระบบไม่ได้ทำให้' },
    { k: 'note', t: '<b>แจ้ง dev</b> พร้อมลิงก์ Section ทาง Slack · /deliver-kit ไม่ได้ส่งข้อความนี้ให้ Designer แจ้งเอง' },

    { k: 'h', t: 'สิ่งที่ระบบไม่ทำแทน', d: 'Deliver Card คือการยืนยันของ Designer ระบบจึงไม่ดำเนินการแทน' },
    { k: 'nolist', items: [
      '<b>ไม่ติ๊ก Checklist</b>',
      '<b>ไม่เปลี่ยน Status</b>',
      '<b>ไม่เขียน Notes และเหตุผลของข้อที่ยังไม่ผ่านแทน Designer</b>',
      '<b>ไม่แก้ไขงานออกแบบ</b> นอกจากรายการที่เลือกในขั้น 2'
    ]},

    { k: 'h', t: 'ข้อผิดพลาดที่พบบ่อย', d: 'จากการทดสอบ 28 ก.ย. และ 16 พ.ย. 2026' },
    { k: 'table', head: ['ปัญหา', 'วิธีแก้'], rows: [
      ['ตั้ง Ready for Dev ทั้งที่ยังไม่พร้อม<small>ระบบไม่ป้องกัน เพราะเป็นการยืนยันของ Designer</small>', 'ใช้ <b>Changes Requested</b> หรือระบุในหมายเหตุ'],
      ['ข้อที่ยังไม่ผ่านไม่มีเหตุผล<small>dev ไม่รู้ว่าขาดอะไร</small>', 'เปิด <b>Reason?</b> ในข้อนั้นแล้วระบุเหตุผล'],
      ['ติ๊กโดยไม่ดูผลตรวจ<small>เช่น ข้อ 1 ทั้งที่ Design Audit ยังไม่ผ่าน</small>', 'อ่านสรุปของระบบก่อนติ๊ก'],
      ['ไฟล์ที่เคยใช้หน้า Deliver แบบเดิม', 'ใช้ต่อได้ · รอบส่งถัดไปให้วาง Deliver Card แทน']
    ]},

    { k: 'h', t: 'คำถามที่พบบ่อย' },
    { k: 'faq', items: [
      { q: 'ต้องใช้กับทุก feature หรือไม่', a: 'ใช้ทุกครั้งก่อนส่ง dev กับทุกงานที่ส่งให้ dev เริ่มพัฒนา รวมถึงงานแก้ไขรอบถัดไป (เพิ่มเลขรอบที่ในการ์ดเดิม) · 1 การ์ดต่อ 1 งาน วางเหนือ Section ของงานที่ส่งมอบ' },
      { q: 'กลับมาทำต่อหลังปิด chat ได้หรือไม่', a: 'ได้ พิมพ์ <code>/deliver-kit</code> พร้อมลิงก์เดิม ระบบจะทำต่อจากขั้นที่ค้างตาม Deliver Card' },
      { q: 'ควรแนบลิงก์ทั้งไฟล์หรือไม่', a: 'ไม่ควร ให้แนบเฉพาะ page หรือ frame ของงานรอบนี้ การแนบทั้งไฟล์ทำให้ระบบตรวจหน้าเก่าและหน้าทดลองด้วย ผลจึงคลาดเคลื่อนและใช้เวลานาน' },
      { q: 'หน้างานเป็น instance ของ component จากหน้าอื่น', a: 'ระบบตรวจที่ master component และระบุหน้าที่ตรวจ · แก้ไขที่ master' },
      { q: 'ต้องแก้ไขทุกข้อก่อนส่งหรือไม่', a: 'ไม่จำเป็น ให้ตั้ง Status เป็น Changes Requested หรือระบุในหมายเหตุ · ส่งรอบใหม่ให้เพิ่มเลขรอบที่ในบรรทัดหัวการ์ด' },
      { q: 'หลัง dev พัฒนาเสร็จต้องทำอะไรต่อ', a: 'ใช้ <code>/qa-check</code> เทียบงาน dev กับ design (หมวด Design QA)' }
    ]}
  ]
};

DATA.topic.dvcl = {
  parent: 'dv', color: 'green', icon: 'check',
  title: 'Checklist 5 ข้อ', tag: 'ความหมายของแต่ละข้อ',
  lede: 'ทุกข้อมาจากปัญหาที่เคยหลุดถึง dev หรือ QA · ลดจาก 7 ข้อเหลือ 5 ข้อเมื่อ 16 พ.ย. 2026',
  blocks: [
    { k: 'img', src: 'IMG_DVCHECK_SRC', alt: 'Handoff Checklist 5 ข้อในการ์ด', cap: 'Handoff Checklist ใน Deliver Card' },
    { k: 'table', head: ['#', 'ข้อ', 'เกณฑ์'], rows: [
      ['1', '<b>ใช้ Design System ครบถ้วน</b>', 'ไม่มี Detached component หรือ Hardcoded value<small>ผ่าน Design Audit</small>'],
      ['2', '<b>ออกแบบครบทุก Data state</b>', 'Empty · Partial data · Loading · Error<small>รวมถึงปุ่มที่ต้องซ่อนหรือปิดใช้งาน</small>'],
      ['3', '<b>วาง Flow ตามโครงสร้างมาตรฐาน</b>', 'หน้าจอเป็น Instance ของ Page component · แยก Section ตาม Flow ย่อย พร้อม Section Label และ Page Label<small>Solid = เปลี่ยนหน้า · Dash = หน้าเดิม</small>'],
      ['4', '<b>ครอบคลุมทุก Breakpoint ใน Scope</b>', 'ระบุ Breakpoint ที่อยู่นอก Scope<small>Mobile app ต้องไม่ถูก System bar บดบัง (Safe area)</small>'],
      ['5', '<b>มี Annotation note ใต้หน้าจอที่มีเงื่อนไขเพิ่มเติม</b>', 'เงื่อนไขการแสดงผล · Max length · ลำดับ Dialog<small>สิ่งที่ตั้งใจไม่แสดงต้องระบุว่า "ไม่แสดง"</small>']
    ]},
    { k: 'note', t: '<b>การ์ดใหม่ไม่ติ๊กมาให้สักข้อ</b> · ข้อที่ยังไม่ผ่านส่งได้ แต่ต้องระบุเหตุผลในการ์ด เพื่อให้ dev เห็นว่าขาดอะไร' },
    { k: 'h', t: 'เปลี่ยนจาก 7 ข้อ', d: '16 พ.ย. 2026' },
    { k: 'table', head: ['เดิม', 'ตอนนี้'], rows: [
      ['States ครบ (default / hover / active / disabled)', 'ตัดออก · state มากับ component ของ Design System'],
      ['Safe area', 'รวมในข้อ 4 Breakpoint'],
      ['Annotation ครบ + ค่าที่ dev ต้องเดา', 'รวมเป็นข้อ 5 Annotation note'],
      ['-', 'เพิ่มข้อ 3 วาง Flow ตามโครงสร้างมาตรฐาน']
    ]},
    { k: 'h', t: 'ที่มาจากกรณีจริง', d: 'B2C App · เทียบ Design QA กับ bug ใน build เดียวกัน' },
    { k: 'table', head: ['ข้อ', 'ตรวจพบ', 'กรณีจริง'], rows: [
      ['4 Breakpoint (Safe area)', '2', 'หน้าหลักสูตรและปุ่มรีวิวถูกแถบล่าง Android บัง'],
      ['5 Annotation note', '4', 'max length · ปุ่มกลับ · modal ซ้อน · ส่วนที่ dev ตอบว่า "ตามดีไซน์ ไม่มีการแสดง"'],
      ['2 Data state', '2', 'ไม่มีภาพ default เมื่อคอร์สไม่มีรูป · ปุ่มรีวิวยังแสดงขณะออฟไลน์']
    ]},
    { k: 'h', t: 'คำศัพท์' },
    { k: 'table', head: ['คำ', 'หมายถึง'], rows: [
      ['<code>hardcode</code>', 'ใส่ค่าสีหรือฟอนต์โดยตรงแทน token / style'],
      ['<code>detach</code>', 'แยก component จาก Design System ทำให้ไม่อัปเดตตาม DS'],
      ['<code>instance</code> / <code>master</code>', 'instance คือสำเนาที่นำไปใช้ master คือต้นฉบับ แก้ที่ master มีผลทุก instance'],
      ['<code>Data state</code>', 'สภาพของข้อมูลบนหน้าจอ เช่น ว่าง โหลดอยู่ ผิดพลาด']
    ]}
  ]
};

DATA.topic.dvkit = {
  parent: 'dv', color: 'blue', icon: 'frame',
  title: 'Deliver Card (Figma)', tag: 'การ์ดใบเดียว · 4 ส่วน',
  lede: 'component ใน Library DesignOps Kit ที่ /deliver-kit ใช้วางการ์ดส่งมอบเหนือ Section ของงาน',
  blocks: [
    { k: 'link', items: [
      { icon: 'frame', color: 'blue', t: 'DesignOps Kit · Figma', d: 'Library กลาง · Deliver Kit มีหน้า Onboard (วิธีใช้) และ Example (ตัวอย่าง)', to: 'https://www.figma.com/design/JB7nZD4KBOXX8q5QW3mucJ', up: 'v2 · 16 พ.ย. 2026' }
    ]},
    { k: 'img', src: 'IMG_DVSTATUS_SRC', alt: 'Deliver Card 4 สถานะ', cap: 'Deliver Card 4 สถานะ · แถบหัวและ badge เปลี่ยนสีตามสถานะ' },
    { k: 'table', head: ['ส่วน', 'รายละเอียด', 'ผู้รับผิดชอบ'], rows: [
      ['Status', 'Draft · In Review · Ready for Dev · Changes Requested<small>การ์ดใหม่เริ่มที่ Draft</small>', 'Designer'],
      ['Design Audit', 'ผลรวม · badge 4 หมวด · แก้ไขแล้ว / คงค้าง', 'ระบบ'],
      ['Handoff Checklist', '5 ข้อ · ข้อที่ยังไม่ผ่านต้องระบุเหตุผล', 'Designer'],
      ['Handoff Details', 'Jira ticket · Figma link · Notes<small>ระบบกรอก Jira ticket และ Figma link</small>', 'ระบบ + Designer']
    ]},
    { k: 'warn', t: '<b>เปิดใช้ Library</b> · Figma → Assets → Libraries → เปิดใช้ <b>[Master] DesignOps Kit</b>' },
    { k: 'note', t: '<b>Status เป็น property ของ component</b> · นับงาน Ready for Dev ได้อัตโนมัติ โดยนับคู่กับ Checklist และ Design Audit' },
    { k: 'note', t: '<b>หน้า Deliver แบบเดิม (v1)</b> เลิกใช้ในงานใหม่ ไฟล์ที่มีอยู่ยังแสดงผลตามปกติ' }
  ]
};

var DVRATCHAT = '<div class="cm"><div class="ct">ขั้น 3 · ร่างเหตุผลและยืนยันทีละข้อ</div>' +
  '<div class="cmeta">01 · Chip กรองสถานะ</div>' +
  '<p style="margin:0 0 8px">ผู้เรียนที่มีคอร์สจำนวนมากหาคอร์สได้ยาก การกรองตามสถานะช่วยให้เห็นเฉพาะกลุ่มที่ต้องการในแตะเดียว <b>(เดา)</b> เลือก Chip แทน Section เพื่อไม่ให้หน้ายาวเกินไป</p>' +
  '<div class="cg y">❓ decision log ระบุว่าแบ่ง Section แต่แบบจริงเป็น Chip เปลี่ยนด้วยเหตุผลใด</div>' +
  '<div class="tip">ตอบ "01 ok" หรือพิมพ์แก้ไข</div></div>';

DATA.topic.dvrat = {
  parent: 'dv', color: 'purple', icon: 'target',
  title: 'Design Rationale', tag: 'เหตุผลการออกแบบ · board ใน Figma',
  lede: 'เหตุผลการออกแบบพร้อมหลักฐาน วางเป็น board ข้างหน้าจอในไฟล์ Figma ใช้ประกอบ review และส่ง dev',
  blocks: [
    { k: 'kv', items: [
      { l: 'คำสั่ง', v: '<code>/rationale &lt;ลิงก์ Figma ของหน้าจอ&gt;</code> ใน Claude Code (design-brain) · ปรึกษาก่อนออกแบบได้โดยไม่ต้องแนบลิงก์' },
      { l: 'ผลลัพธ์', v: 'Board ประกอบด้วยหน้าจอ <b>หมุดเลข</b> และ<b>Card เหตุผล</b> พร้อมหลักฐานและ Trade-offs' }
    ]},
    { k: 'h', t: 'ทำไมต้องมี' },
    { k: 'why', p: 'เหตุผลของ design decision อยู่ในความจำของผู้ออกแบบ เมื่อถูกถามใน review หรือจาก dev ต้องอธิบายใหม่ทุกครั้ง', g: 'บันทึกเหตุผล<b>พร้อมหลักฐาน</b>ไว้ข้างหน้าจอ ใช้ได้ทั้งตอน review และตอนส่ง dev', r: 'ใช้กับ B2C App แล้ว <b>3 board</b>: Homepage · Curriculum · My Course' },

    { k: 'h', t: 'ใช้เมื่อ', d: 'เฉพาะหน้าที่มี decision ที่อาจถูกถามว่า "ทำไม" (ปกติ 1-3 หน้าต่อ feature · หน้าละ 3-6 ข้อ)' },
    { k: 'table', head: ['ใช้เมื่อ', 'Mode', 'ผลลัพธ์'], rows: [
      ['<b>ก่อน UI review / ขอ approve</b><small>กรณีหลัก</small>', 'เขียนลง board', 'หลักฐานประกอบการนำเสนอ และส่ง dev ต่อได้'],
      ['<b>decision ที่ยังไม่มั่นใจ</b>', 'ปรึกษา → ค่อยลง board', 'หลักฐาน<b>ทั้งสนับสนุนและคัดค้าน</b> เพื่อประเมินก่อน review'],
      ['<b>ก่อนส่ง dev</b>', 'เขียนลง board', '<code>/deliver-kit</code> จะแนะนำหากยังไม่มี'],
      ['<b>ยังไม่ได้ออกแบบ</b>', 'ปรึกษา', 'ทางเลือกพร้อมหลักฐาน']
    ]},
    { k: 'warn', t: '<b>ห้ามใช้หาเหตุผลรองรับ decision ที่ไม่มั่นใจ</b> · ระบบสร้างเหตุผลที่น่าเชื่อถือได้เสมอแม้ decision ผิด ให้ใช้ mode ปรึกษา หากหลักฐานคัดค้านให้ปรับแบบหรือหารือใน review' },
    { k: 'p', t: '<b>ไม่จำเป็นต้องใช้:</b> แก้ไขเล็กน้อย (ข้อความ ระยะ bug) · ใช้ pattern มาตรฐานของ Design System ทั้งหน้า · ยังทดลองหลายแบบ' },

    { k: 'h', t: 'ก่อนเรียกคำสั่ง', d: '<b>ไม่ต้องเตรียม board</b> ระบบสร้างให้ · สิ่งที่ต้องเตรียมคือข้อมูล เนื่องจากระบบไม่แต่งหลักฐานแทน' },
    { k: 'table', head: ['เตรียม', 'หากไม่มี'], rows: [
      ['<b>1. เลือกหน้า</b><small>เฉพาะหน้าที่มี decision ที่อาจถูกถาม · ลิงก์ frame</small>', 'ดำเนินการไม่ได้'],
      ['<b>2. ลิงก์ Jira ticket หรือ PRD</b>', 'ป้าย Project ไม่มีแหล่งอ้างอิง'],
      ['<b>3. ตัวเลขที่ใช้ตัดสินใจ</b><small>Analytics · Dashboard · ผล QA</small>', 'ป้าย Data ว่าง'],
      ['<b>4. เหตุผลเบื้องต้นของ Designer</b>', 'เสี่ยงยืนยันเหตุผลที่ระบบร่าง ทั้งที่ไม่ได้ตัดสินใจด้วยเหตุผลนั้น']
    ]},

    { k: 'h', t: 'ผลลัพธ์', d: 'ตัวอย่าง B2C App หน้า My Course · หมุดเลขตรงกับเลข card' },
    { k: 'img', src: 'IMG_DVRATBOARD_SRC', alt: 'Board Design Rationale หน้า My Course: แถบซ้าย หน้าจอพร้อมหมุด 01-03 และ card เหตุผล 3 ใบ', cap: 'Board <code>Design Review - My Course</code> ในไฟล์ B2C Application หน้า Design Rationale' },

    { k: 'h', t: 'ขั้นตอน', d: '4 ขั้น · Designer เลือก decision (ขั้น 2) และยืนยันเหตุผล (ขั้น 3) ที่เหลือระบบทำ' },
    { k: 'flow', svg: FLOW_RAT, cap: 'ระบบร่าง Designer ตัดสิน · ข้อที่ไม่ยืนยันจะไม่ลง board' },
    { k: 'srow', n: 1, t: 'อ่านบริบท', who: [['a', 'ระบบทำ']], dl: [
        ['ระบบอ่าน', 'หน้าจอจาก Figma · PRD / AC จาก Jira · persona และ decision เดิมของ BU ใน design-brain'],
        ['บันทึก', 'ที่มาของข้อมูล ใช้เป็นหลักฐานป้าย Project']
      ] },
    { k: 'srow', n: 2, t: 'เลือก decision', who: [['a', 'ระบบเสนอ'], ['h', 'Designer เลือก']], mine: true, dl: [
        ['ระบบเสนอ', 'decision 3-6 ข้อ พร้อมระบุข้อที่มีหลักฐานรองรับ'],
        ['Designer ทำ', 'ตอบเป็นหมายเลข เช่น "1, 3, 4" หรือเพิ่มข้อใหม่']
      ] },
    { k: 'srow', n: 3, t: 'ยืนยันเหตุผล', who: [['h', 'Designer ทำ']], mine: true, dl: [
        ['ระบบร่าง', 'เหตุผลเบื้องต้น ส่วนที่ไม่มีที่มาติดป้าย <b>(เดา)</b>'],
        ['Designer ทำ', '<b>ยืนยันหรือแก้ไขทีละข้อ</b> ข้อที่ไม่ยืนยันจะไม่ลง board · คำถามข้อเท็จจริงจากระบบต้องตอบก่อน']
      ], html: DVRATCHAT, cap: 'ตัวอย่างจากการทดสอบหน้า My Course' },
    { k: 'srow', n: 4, t: 'หลักฐาน + วาง board', who: [['a', 'ระบบทำ']], dl: [
        ['Sources', '2-4 ข้อต่อ card ป้าย 7 แบบ · <b>Project / Data ต้องมีที่มาจริง</b>'],
        ['วางลงไฟล์', 'ถามตำแหน่ง แล้ววางหน้าจอ หมุดเลข และ card'],
        ['หลักฐานคัดค้าน', 'แจ้ง Designer ก่อนเขียน board ไม่คัดเฉพาะหลักฐานสนับสนุน']
      ], img: { src: 'IMG_DVRATCARD_SRC', alt: 'Card Design Rationale 03 ความยาวคอร์สและ Progress bar พร้อม Sources 4 ข้อ และ Trade-offs', cap: 'Card 1 ใบ = 1 decision · Rationale · Sources · Trade-offs' } },

    { k: 'h', t: 'ป้าย Source 7 แบบ', d: 'ระบุแหล่งอ้างอิงของเหตุผล' },
    { k: 'table', head: ['ป้าย', 'ใช้เมื่ออ้างอิง', 'ตัวอย่าง'], rows: [
      ['Heuristic', 'Nielsen 10 ข้อ', 'Nielsen #1 Visibility of System Status'],
      ['Principle', 'หลักการออกแบบพื้นฐาน', 'Visual Hierarchy · Progressive Disclosure'],
      ['Research', 'ทฤษฎีหรืองานวิจัยที่มีผู้คิดค้น', 'BJ Fogg · Fitts\'s Law · Goal-Gradient'],
      ['Expert', 'guideline ทางการ', 'Apple HIG · Material Design · WCAG'],
      ['Benchmark', 'แนวทางของแอปอื่น', 'Duolingo · Coursera · Spotify'],
      ['Project', 'เอกสารของโปรเจกต์<small>ต้องมีที่มาจริง</small>', 'PRD · AC ใน Jira · persona'],
      ['Data', 'ตัวเลขจริงขององค์กร<small>ต้องมีที่มาจริง</small>', 'Analytics · Dashboard · ผล QA']
    ]},

    { k: 'h', t: 'สิ่งที่ระบบไม่ดำเนินการ' },
    { k: 'nolist', items: [
      '<b>ไม่แต่งเหตุผลแทน Designer</b> ทุกข้อต้องยืนยัน',
      '<b>ไม่แต่งตัวเลขหรือชื่อเอกสาร</b> ในป้าย Project / Data',
      '<b>ไม่แนะนำการปรับแบบ</b> ใช้ <code>/critique</code>',
      '<b>ไม่แก้ไข frame งานออกแบบ</b> เขียนเฉพาะ board rationale'
    ]},

    { k: 'link', items: [
      { icon: 'frame', color: 'purple', t: 'Design Rationale Template · Figma', d: 'library card · ป้าย Source · หมุดเลข', to: 'https://www.figma.com/design/G7q7EuE251iSoap0YzNsm8/-Master--Design-Rationale-Template?node-id=2001-873', up: 'publish 28 ก.ย. 2026' },
      { icon: 'target', color: 'orange', t: 'ตัวอย่างจริง · B2C App', d: 'Homepage · Curriculum · My Course', to: 'https://www.figma.com/design/e9cWDHGiXcZoCYzgTfPfQY/-B2C--B2C-Application?node-id=2859-4308', up: '3 board' }
    ]}
  ]
};
