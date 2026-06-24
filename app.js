function doPost(e) {
  try {
    // เปิดสเปรดชีตปัจจุบันที่สคริปต์นี้ผูกอยู่
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();
    
    // รับและแปลงข้อมูลวัตถุ JSON ที่หน้าเว็บส่งมา
    var payload = JSON.parse(e.postData.contents);
    
    // จัดเก็บแถวข้อมูลเรียงตามโครงสร้างคอลัมน์ที่คุณต้องการ
    sheet.appendRow([
      new Date(),              // วันเวลาที่กดสมัคร
      payload.prefix,          // 1. คำนำหน้า
      payload.fullName,        // 2. ชื่อ-สกุล
      payload.age,             // 3. อายุ (คำนวณเรียบร้อย)
      payload.competition,     // 4. ประเภทที่ลง + ชาย-หญิงน้ำหนักไม่เกิน...
      payload.gender,          // 5. เพศ (อ้างอิงแปรเปลี่ยนตามคำนำหน้า)
      payload.dob,             // วันเกิดนักกีฬา
      payload.education,       // ระดับชั้นเรียน
      payload.districtGroup,   // กลุ่มเขตโรงเรียน
      payload.school,          // โรงเรียน
      payload.coachPrefix + payload.coachName, // ชื่อผู้ปกครอง/โค้ดควบคุม
      payload.coachTel         // เบอร์โทรศัพท์ติดต่อ
    ]);
    
    // ตอบกลับหน้าเว็บหลักว่าดำเนินงานเรียบร้อย
    return ContentService.createTextOutput(JSON.stringify({ "status": "success" }))
                         .setMimeType(ContentService.MimeType.JSON);
                         
  } catch(error) {
    return ContentService.createTextOutput(JSON.stringify({ "status": "error", "message": error.toString() }))
                         .setMimeType(ContentService.MimeType.JSON);
  }
}