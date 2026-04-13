// document.getElementById("form-wrap").addEventListener("submit", function (e) {
//   e.preventDefault();
//   const form = e.target; // ✅ FIX: define form correctly

//   const formData = new FormData();
//    formData.append("name", form.name.value);
//   formData.append("email", form.email.value);
//   formData.append("message", form.message.value);

//   fetch("https://script.google.com/macros/s/AKfycbyWUTWoAMqPFV4rKvfsNpk1MH0QiTS69XMXdsgCpvPYd8pbfhQNUDdWgqiwdNNO2TPE1Q/exec", {
//     method: "POST",
//     body: formData
//   })
//   // in below we can also send resp as text which is betere for appscritp backend like resp.text()
//   .then(res => res.json()) 
//   .then(data => {
//     console.log("Success:", data);
//     alert("Form submitted successfully ✅");
//   })
//   .catch(err => {
//     console.log("Error:", err);
//     alert("Error ❌");
//   });
// });




// 🎯 Step 1: Find the form in HTML using its ID
document.getElementById("form-wrap")

  // 🎯 Step 2: Attach an event listener to detect "submit" event
  // This runs WHEN user clicks submit button
  .addEventListener("submit", function (e) {

  // ❌ Step 3: Stop default form behavior (page reload)
  // Without this, form will refresh page and stop JS
  e.preventDefault();

  // 🎯 Step 4: e = event object
  // e.target = the element that triggered the event (the form)
  // it will store or warp whole form elemets than we can target vales of form
  const form = e.target;
console.log("here is form evemt targert " ,e.target);
  // 🎯 Step 5: Extract values from form inputs
  // form.name.value → input with name="name"
  const name = form.name.value.trim(); // remove extra spaces
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  // ======================
  // ❌ VALIDATION START
  // ======================

  // 🎯 Step 6: Regex for name validation
  // Only letters (A-Z) and spaces allowed, 2–50 characters
  const nameRegex = /^[A-Za-z\s]{2,50}$/;

  // ❌ Step 7: Check if name is empty
  if (!name) {
    alert("Name is required ❌");
    return; // stop function execution
  }

  // ❌ Step 8: Check if name matches pattern
  if (!nameRegex.test(name)) {
    alert("Name must be 2–50 letters only ❌");
    return;
  }

  // 🎯 Step 9: Email pattern validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ❌ Step 10: Check empty email
  if (!email) {
    alert("Email is required ❌");
    return;
  }

  // ❌ Step 11: Check valid email format
  if (!emailRegex.test(email)) {
    alert("Enter a valid email ❌");
    return;
  }

  // ❌ Step 12: Check empty message
  if (!message) {
    alert("Message is required ❌");
    return;
  }

  // ❌ Step 13: Minimum message length check
  if (message.length < 10) {
    alert("Message must be at least 10 characters ❌");
    return;
  }

  // ❌ Step 14: Maximum message length check
  if (message.length > 500) {
    alert("Message too long (max 500 characters) ❌");
    return;
  }

  // ======================
  // ❌ VALIDATION END
  // ======================

  // 🎯 Step 15: Create FormData object
  // FormData = special JS object used to send form data to server
  const formData = new FormData();

  // 🎯 Step 16: Add values into FormData (key-value pairs)
  // These keys must match Google Apps Script e.parameter keys
  formData.append("name", name);
  formData.append("email", email);
  formData.append("message", message);

  // 🎯 Step 17: Send data to Google Apps Script backend
  fetch("https://script.google.com/macros/s/AKfycbyWUTWoAMqPFV4rKvfsNpk1MH0QiTS69XMXdsgCpvPYd8pbfhQNUDdWgqiwdNNO2TPE1Q/exec", {
    method: "POST", // POST = sending data to server
    body: formData   // sending form data
  })

  // 🎯 Step 18: Convert response from server into TEXT
  .then(res => res.text())

  // 🎯 Step 19: Handle success response
  .then(data => {
    console.log("Success:", data); // log server response
    alert("Form submitted successfully ✅"); // show success message

    // 🎯 Step 20: Reset form fields after success
    form.reset();
  })

  // 🎯 Step 21: Handle errors (network/server failure)
  .catch(err => {
    console.log("Error:", err); // log error in console
    alert("Error ❌"); // show error message
  });

});