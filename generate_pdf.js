const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const doc = new PDFDocument({ margin: 50 });
doc.pipe(fs.createWriteStream(path.join(publicDir, 'Harish_Babu_Resume.pdf')));

// Header
doc.fontSize(24).font('Helvetica-Bold').text('HARISH BABU');
doc.fontSize(11).font('Helvetica').text('8300244942  |  harishbabu17081@gmail.com  |  Madurai - Tamilnadu');
doc.moveDown();

// Summary
doc.fontSize(14).font('Helvetica-Bold').text('SUMMARY');
doc.rect(50, doc.y, 500, 1).fill('#000000');
doc.moveDown(0.5);
doc.fontSize(11).font('Helvetica').fillColor('#333333').text(
  'Full Stack Developer with hands-on experience in Flutter application development and a strong passion for building scalable Java backend systems. Skilled in designing secure RESTful APIs using Spring Boot, Hibernate, and Microservices architecture. Experienced in implementing real-time features, JWT-based authentication, and clean, modular backend structures. Committed to writing maintainable, high-performance code across both mobile and server-side applications.',
  { align: 'justify' }
);
doc.moveDown();

// Technical Skills
doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('TECHNICAL SKILLS');
doc.rect(50, doc.y, 500, 1).fill('#000000');
doc.moveDown(0.5);
doc.fontSize(11).fillColor('#333333')
   .font('Helvetica-Bold').text('Programming Languages : ', { continued: true }).font('Helvetica').text('Dart, Java, Javascript')
   .font('Helvetica-Bold').text('Frameworks : ', { continued: true }).font('Helvetica').text('Flutter, Spring, Springboot, React.js, nodejs, express.js')
   .font('Helvetica-Bold').text('ORM & Persistence : ', { continued: true }).font('Helvetica').text('Hibernate, JPA')
   .font('Helvetica-Bold').text('Architecture & Design : ', { continued: true }).font('Helvetica').text('Microservices Architecture, RESTful APIs, MVC Pattern')
   .font('Helvetica-Bold').text('Databases : ', { continued: true }).font('Helvetica').text('MongoDB, Postgres, Firebase')
   .font('Helvetica-Bold').text('Tools & Others : ', { continued: true }).font('Helvetica').text('Git, Github, Android Studio, Postman, VS Code')
   .font('Helvetica-Bold').text('Languages : ', { continued: true }).font('Helvetica').text('English, Tamil');
doc.moveDown();

// Work Experience
doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('WORK EXPERIENCE');
doc.rect(50, doc.y, 500, 1).fill('#000000');
doc.moveDown(0.5);
doc.fontSize(12).font('Helvetica-Bold').text('Flutter Developer | Waioz Consultancy Service Pvt Ltd');
doc.fontSize(11).font('Helvetica').text('Jun 2024 - Present');
doc.moveDown(0.5);
doc.fontSize(11).fillColor('#333333')
   .text('• Developed and delivered 2 business-based cross-platform mobile applications using Flutter.')
   .text('• Built clean, responsive, and user-friendly UI/UX following modern design principles.')
   .text('• Integrated RESTful APIs for seamless data communication.')
   .text('• Implemented push notifications, dynamic links, and socket connections.')
   .text('• Collaborated in an Agile development environment.')
   .text('• Worked closely with backend teams and designers.');
doc.moveDown();

// Projects
doc.fontSize(14).font('Helvetica-Bold').fillColor('#000000').text('PROJECTS');
doc.rect(50, doc.y, 500, 1).fill('#000000');
doc.moveDown(0.5);

doc.fontSize(12).font('Helvetica-Bold').text('Network Interconnecting Partner');
doc.fontSize(11).font('Helvetica').fillColor('#333333')
   .text('• Developed a cross-platform Flutter mobile application for business networking.')
   .text('• Implemented real-time one-to-one chat sharing text, images, and documents.');
doc.moveDown(0.5);

doc.fontSize(12).font('Helvetica-Bold').fillColor('#000000').text('Medieiz');
doc.fontSize(11).font('Helvetica').fillColor('#333333')
   .text('• Developed a Flutter mobile app for customers to book home renovation services.')
   .text('• Enabled users to receive real-time updates and contractor assignments.');
doc.moveDown(0.5);

doc.fontSize(12).font('Helvetica-Bold').fillColor('#000000').text('Medieiz Service Partner');
doc.fontSize(11).font('Helvetica').fillColor('#333333')
   .text('• Built a separate Flutter application for contractors to manage assigned bookings.')
   .text('• Implemented real-time booking assignment using socket-based communication.');

doc.end();
console.log("PDF generated successfully!");
