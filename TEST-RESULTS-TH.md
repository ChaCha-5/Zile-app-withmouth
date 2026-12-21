# ผลตรวจ ZìLè 3.0.1

การทดสอบอัตโนมัติใช้ Node.js จำลองหน้าจอ การกดปุ่ม การส่งคำตอบ เวลาและพื้นที่จัดเก็บในเครื่อง ทดสอบทั้งโค้ดเว็บและสคริปต์ที่ฝังใน HTML รุ่นพกพา ข้อมูลทั้งหมดเป็นข้อมูลจำลอง

## ข้อที่พบและแก้แล้ว

ทดสอบกับไฟล์รุ่น 3.0 โดยตอบผิดข้อ 2 และ 5 ในชุดเติมคำ 6 ข้อ แล้วกดทวนเฉพาะข้อที่ผิด การเปรียบเทียบเนื้อหาโจทย์ที่แอปสร้างตรวจพบว่าเปลี่ยนชนิดของคำถาม แม้ในตัวอย่างที่รหัสคำตรงกัน จึงยืนยันได้ว่ามีการสร้างโจทย์ใหม่ แต่ไม่มีข้อมูลย้อนหลังพอที่จะระบุคำที่ผู้ใช้พบในรอบจริง

รุ่น 3.0.1 ผ่านกรณีเดียวกัน เมื่อทำข้อ 2 ถูกแล้วผิดข้อ 5 ซ้ำ ระบบให้แก้เพียงข้อ 5 เมื่อถูกครบปุ่มจะหายไป การทดสอบเพิ่มเติมครอบคลุมทุกแบบของผลถูกผิดในชุดผสม 6 ข้อ รวม 64 แบบ ตรวจคำถามทั้ง 15 รูปแบบ การออกแล้วกลับเข้าชุด การจับคู่ การจัดคิวนัดทบทวนและการย้ายประวัติ รวมทั้งการผ่านเลเวล 1 ถึง 500 ต่อเนื่อง

## ขอบเขต

ตัวเลขคำซ้ำในผลด้านล่างมาจากการจำลองชุดผสม 40 รอบโดยเริ่มจากเลเวล 353 และใช้เวลาในระบบจำลองคงที่ คำถึงนัดหรือคลังคำขนาดเล็กอาจทำให้มีคำซ้ำในการใช้งานจริง การตรวจชุดนี้ไม่ได้วัดผลสัมฤทธิ์ของผู้เรียน ตรวจความถูกต้องของคำแปลทุกคำ หรือทดสอบเสียง การสัมผัส การแสดงผลและแคชของเว็บบนอุปกรณ์จริง

## ผลจากการรัน

ดูคำสั่งทดสอบซ้ำได้ใน README.md

```text
Course, options, examples, tone and character counts, assets OK
All tabs, night options, story, lab, placement, failure and lessons through final checkpoint OK
Schedule, due date previews, 10-minute lapse, early review, delayed recall and backup tests OK
Card and graded quiz resume, quiet switching and placement scoring OK
Practice resume, missed-only, single-target correction, due-only queue OK
40 rounds with reloads: 333 distinct targets / 351 word prompts, no adjacent repeats. 12 formats
Visual targets by HSK, seven optional packs, cross-library stars, lab, 20 story drills OK
Persistent format rotation, early-practice cap, v2.5 state migration and hints OK
All 3,792 terms have usable context prompts. Starter variants rotate with reloads.
Completed through 50
Completed through 100
Completed through 150
Completed through 200
Completed through 250
Completed through 300
Completed through 350
Completed through 400
Completed through 450
Completed through 500
Full 500-level journey and final backup OK
2 of 6 missed -> 2 exact cards -> 1 -> 0, original numbers 2 and 5, reloads, lesson lock and score OK
Exact card HTML before and after retry and restore OK: meaning, pinyin, thai_to_hanzi, listen, visual_pick, picto_to_hanzi, visual_fusion, cloze, context, recall, tones, assembly, sentence
Matching and picture matching: correct pairs excluded, distractors intact, partial progress restored OK
Sentence-only error, Explore isolation and 3.0 bookmark migration OK
All 64 correct/incorrect combinations in 6-question mixed review OK
Hints stay assisted on resume, lesson correction preserves unrelated paused review OK
Portable script startup, embedded art, markup and saved quiz restoration OK
Packaged HTML: wrong #2 and #5 -> same cards in order -> only #5 -> cleared, XP unchanged

```
