# การตั้งชื่อไฟล์ภาพ

ใช้ตัวอักษรอังกฤษตัวเล็กและขีดกลาง (`kebab-case`) โดยคงนามสกุลตามชนิดไฟล์จริง ไม่ใส่ timestamp หรือรหัสสุ่ม

| ประเภท | รูปแบบ | ตัวอย่าง |
|---|---|---|
| มาสคอตกีฬา | `mascot-{sport-id}.png` | `mascot-table-tennis.png` |
| มาสคอตคู่ | `mascot-pair-{variant}.{ext}` | `mascot-pair-transparent.png` |
| มาสคอตอื่น | `mascot-{character}-{usage}.{ext}` | `mascot-naga-hero.jpg` |
| สนาม | `venue-rmu-{venue-name}.jpg` | `venue-rmu-main-stadium.jpg` |
| ภาพการแข่งขัน | `sport-{sport-id}-{scene}.jpg` | `sport-sepak-takraw-action.jpg` |

ชื่อกีฬาใช้ค่าเดียวกับ `SportCategory.id` ใน `src/data/gamesData.ts` เช่น `sepak-takraw` และ `muay-thai`

## การอ้างอิงและเพิ่มภาพ

- ภาพใน `public/assets/aistudio/` ใช้ URL `/assets/aistudio/{filename}`
- ภาพใน `src/assets/images/` ใช้ URL `/src/assets/images/{filename}` โดย Vite plugin ที่มีอยู่จะคัดลอกเข้า `dist/src/assets/images/` ตอน build
- รวม path ที่ใช้งานไว้ใน `GENERATED_ASSETS` หรือ `SPORT_MASCOT_ASSETS` ของ `src/data/gamesData.ts`
- เมื่อเปลี่ยนชื่อ ให้แก้ path ในข้อมูลส่วนกลางและตรวจว่าไฟล์ปลายทางมีจริงทั้งใน source และ `dist` หลัง build
- เว็บไซต์ใช้ `mascot-pair-transparent.png` เป็นภาพมาสคอตคู่
- นำภาพที่ไม่ได้ใช้งาน `mascot-pair-original.jpg` และ `mascot-naga-hero.jpg` ออกจากโปรเจกต์ รวมถึงประวัติ Git ภายใต้ชื่อเดิมและชื่อใหม่ โดยสำรองไฟล์และประวัติไว้ภายนอก repository ก่อนดำเนินการ

## ตารางชื่อเดิมและชื่อใหม่

การเปลี่ยนชื่อครั้งนี้คงเนื้อหาและชนิดไฟล์ภาพเดิมทั้งหมด ตรวจด้วย SHA256 ก่อนและหลังเปลี่ยนชื่อ

| โฟลเดอร์ | ชื่อเดิม | ชื่อใหม่ |
|---|---|---|
| `public/assets/aistudio/` | `_________56443c5c.png` | `mascot-taekwondo.png` |
| `public/assets/aistudio/` | `______7803c362.png` | `mascot-petanque.png` |
| `public/assets/aistudio/` | `____________f5df9072.png` | `mascot-sepak-takraw.png` |
| `public/assets/aistudio/` | `_______3501d627.png` | `mascot-futsal.png` |
| `public/assets/aistudio/` | `_______1a08e910.png` | `mascot-tennis.png` |
| `public/assets/aistudio/` | `________747e1233.png` | `mascot-swimming.png` |
| `public/assets/aistudio/` | `_____________9de558b0.png` | `mascot-table-tennis.png` |
| `public/assets/aistudio/` | `______3dde00e2.png` | `mascot-athletics.png` |
| `public/assets/aistudio/` | `__________2b66f074.png` | `mascot-badminton.png` |
| `public/assets/aistudio/` | `_______d232dc6a.png` | `mascot-football.png` |
| `public/assets/aistudio/` | `_______5c47ba4b.png` | `mascot-muay-thai.png` |
| `public/assets/aistudio/` | `___________b94f6692.png` | `mascot-volleyball.png` |
| `public/assets/aistudio/` | `_______881d25a9.png` | `mascot-karate.png` |
| `public/assets/aistudio/` | `__________885d208a.png` | `mascot-basketball.png` |
| `public/assets/aistudio/` | `_____77378184.png` | `mascot-judo.png` |
| `public/assets/aistudio/` | `mascots-transparent.png` | `mascot-pair-transparent.png` |
| `public/assets/aistudio/` | `S__10018843_88ef22be.jpg` | `mascot-pair-original.jpg` (นำออกแล้ว) |
| `src/assets/images/` | `rmu_main_stadium_1796121328137.jpg` | `venue-rmu-main-stadium.jpg` |
| `src/assets/images/` | `rmu_indoor_gymnasium_1796121331157.jpg` | `venue-rmu-indoor-gymnasium.jpg` |
| `src/assets/images/` | `rmu_aquatics_center_1796121332433.jpg` | `venue-rmu-aquatics-center.jpg` |
| `src/assets/images/` | `sepak_takraw_action_1796121330581.jpg` | `sport-sepak-takraw-action.jpg` |
| `src/assets/images/` | `esports_arena_rmu_1796121332154.jpg` | `venue-rmu-esports-arena.jpg` |
| `src/assets/images/` | `naga_mascot_hero_1796121328692.jpg` | `mascot-naga-hero.jpg` (นำออกแล้ว) |
