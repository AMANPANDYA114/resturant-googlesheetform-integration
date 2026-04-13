App script code explaination


function doPost(e) {
  const sheet = SpreadsheetApp
    .openById("1kmAmN5aooJ6Gj2vhWLe0nde7v2uLQpy_ADNMkiNlyjg")
    .getSheetByName("Sheet1");

  const adminEmail = "amanpandya161@gmail.com";

  const name = e.parameter.name;
  const email = e.parameter.email;
  const message = e.parameter.message;

  // Save to sheet
  sheet.appendRow([new Date(), name, email, message]);

  const subject = "New Lead Received 🚀";
  const userSubject = "Thanks for contacting us!";

  const adminBody = `New Lead Received:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;

  const userBody = `Hi ${name},\n\nThanks for reaching out!\n\nWe received:\n"${message}"\n\nTeam`;

  // send admin email
  MailApp.sendEmail(adminEmail, subject, adminBody);

  // send user email (ONLY if not admin)
  if (email !== adminEmail) {
    MailApp.sendEmail(email, userSubject, userBody);
  }

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}


each code explaination below one by one -


🧠 FULL LINE-BY-LINE EXPLANATION
// 🚀 This function runs automatically when a POST request comes to your Google Apps Script Web App
function doPost(e) {

👉 doPost(e) means:

doPost = runs when frontend sends POST request
e = event object (contains data sent from form)
  const sheet = SpreadsheetApp

👉 SpreadsheetApp = Google Apps Script service to work with Google Sheets
👉 This line starts accessing your sheet

    .openById("1kmAmN5aooJ6Gj2vhWLe0nde7v2uLQpy_ADNMkiNlyjg")

👉 Opens your Google Sheet using its unique ID
👉 This ID comes from your sheet URL

    .getSheetByName("Sheet1");

👉 Selects the tab named Sheet1 inside your spreadsheet
👉 Now sheet = active worksheet where data will go

  const adminEmail = "amanpandya161@gmail.com";

👉 Stores admin email address
👉 This is where alerts will be sent

  const name = e.parameter.name;

👉 Gets "name" sent from frontend form
👉 Example: name=Aman

  const email = e.parameter.email;

👉 Gets user email from form data

  const message = e.parameter.message;

👉 Gets user message from form

📊 SAVE TO GOOGLE SHEET
  sheet.appendRow([new Date(), name, email, message]);

👉 Adds a new row in Google Sheet

It stores:

Column	Value
Date	current time
Name	user name
Email	user email
Message	user message
📩 EMAIL SUBJECTS
  const subject = "New Lead Received 🚀";

👉 Email subject for admin

  const userSubject = "Thanks for contacting us!";

👉 Email subject for user

🧾 ADMIN EMAIL BODY
  const adminBody = `New Lead Received:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;

👉 This creates admin email message

\n means:

👉 new line

So admin email looks like:

New Lead Received:

Name: Aman
Email: aman@gmail.com
Message: Hello
🙋 USER EMAIL BODY
  const userBody = `Hi ${name},\n\nThanks for reaching out!\n\nWe received:\n"${message}"\n\nTeam`;

👉 This is email sent to user

Example:

Hi Aman,

Thanks for reaching out!

We received:
"Hello"

Team
📩 SEND EMAIL TO ADMIN
  MailApp.sendEmail(adminEmail, subject, adminBody);

👉 Sends email to ADMIN using Gmail service

Format:

sendEmail(to, subject, body)
⚠️ CONDITION CHECK
  if (email !== adminEmail) {

👉 Prevents sending user email to admin itself
👉 If user email = admin email → skip

    MailApp.sendEmail(email, userSubject, userBody);

👉 Sends thank-you email to USER

📤 RESPONSE BACK TO FRONTEND
  return ContentService

👉 Returns response back to browser/frontend

    .createTextOutput(JSON.stringify({ success: true }))

👉 Sends JSON response:

{ "success": true }
    .setMimeType(ContentService.MimeType.JSON);

👉 Tells browser:

“This response is JSON format”

}

👉 End of function








🧠 What this code does
return ContentService
  .createTextOutput(JSON.stringify({ success: true }))

👉 It sends a response back to your frontend (browser) after the form is processed.

⚡ Step-by-step breakdown
1. JSON.stringify({ success: true })
{ success: true }

👉 This is a JavaScript object

After converting to JSON:

{"success":true}

👉 Now it becomes a text format

2. createTextOutput(...)
ContentService.createTextOutput(...)

👉 This tells Google Apps Script:

“Send this text back to the browser as a response”

3. Final return
return ContentService.createTextOutput(...)

👉 This ends the function and sends response to frontend

📡 What frontend receives

In your JavaScript:

fetch(url)
  .then(res => res.text())
  .then(data => {
    console.log(data);
  });

👉 The data will be:

{"success":true}
🧠 Simple real-world meaning

👉 It’s like:

“Server saying: Yes bro, I got your form successfully 👍”

If you want to send data back to frontend (GET API style)

You use:

function doGet() {
  const sheet = SpreadsheetApp
    .openById("SHEET_ID")
    .getSheetByName("Sheet1");

  const data = sheet.getDataRange().getValues();

  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}


⚡ Why it is needed

Without this:

❌ Frontend will not know if:

form saved
email sent
error happened

With this:

✅ Frontend gets confirmation


🧠 SIMPLE FLOW SUMMARY
When user submits form:
📥 Data comes into doPost(e)
📦 Extract name/email/message
📊 Save into Google Sheet
📩 Send email to admin
🙋 Send thank-you email to user
📤 Return success response to frontend
🔥 ONE LINE UNDERSTANDING

👉 This code is a Lead Automation System

Sheet = database
MailApp = notification system
doPost = API endpoint




