INVOICE GENERATOR

I had a client that needed this web app to sum his work up in a couple of steps in order to financially have everything in order. This is a simple invoice generator that runs entirely in the browser. Users fill in details, add services and export a ready-to-send one click .pdf invoice export.

The project structure is a classic one. Using html, css and javascript with files already separated and ordered, the web app allows an easy-to-use customizable interface using jsPDF and html2canvas with both MIT licences for PDF creation and rendering a .pdf to image for a smaller size of export, which I signed as a copyright reservation to their authors inside the code. I found these online while looking for the easiest way to export pdfs on request of a user using an app I was yet to make at that moment.

Structure:

index.html                 Page markup
css/style.css              Styles
js/app.js                  Application logic (live preview, totals, PDF export)
lib/jspdf.umd.min.js       jsPDF 2.5.1 (MIT) – PDF creation
lib/html2canvas.min.js     html2canvas 1.4.1 (MIT) – renders the invoice to an image

The fields are pre-filled with fictional sample data which users can replace with real values.

To run the app locally, just open the index.html file from your browser.
