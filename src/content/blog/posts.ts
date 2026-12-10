import type { BlogPost } from "./types";

/**
 * Blog posts, newest first. Each targets one search phrase chosen from keyword research
 * (Ahrefs keyword generator + Google autocomplete, December 2026) and links to the matching tool.
 * Keep claims factual: when rules differ by institution or country, say so.
 */
export const posts: BlogPost[] = [
  {
    slug: "cgpa-to-percentage",
    title: "CGPA to Percentage: Formulas & Examples",
    h1: "How to Convert CGPA to Percentage: Formulas and Worked Examples",
    description:
      "Convert CGPA to percentage on a 4.0 or 10-point scale. See the common formulas, worked examples, a quick table and why your university's own rule always wins.",
    keyword: "cgpa to percentage",
    category: "Students",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "There is no single worldwide formula for turning CGPA into a percentage. The quickest estimate on a 4.0 scale is CGPA ÷ 4 × 100, so a 3.2 CGPA is about 80%. For anything official, such as a job form, scholarship or degree equivalence, use the conversion your own university publishes, because many use their own table.",
    body: [
      { h2: "The quick formula (4.0 scale)" },
      {
        p: "If your university grades on a 4.0 scale and has not published its own conversion, the simple proportional method is the most common estimate: **Percentage = (CGPA ÷ 4) × 100**. It treats a perfect 4.0 as 100% and scales everything else in a straight line.",
      },
      {
        ul: [
          "3.5 CGPA → 3.5 ÷ 4 × 100 = **87.5%**",
          "3.2 CGPA → 3.2 ÷ 4 × 100 = **80%**",
          "2.8 CGPA → 2.8 ÷ 4 × 100 = **70%**",
        ],
      },
      {
        table: {
          caption: "Simple proportional method (CGPA ÷ 4 × 100)",
          head: ["CGPA (out of 4)", "Estimated percentage"],
          rows: [
            ["4.00", "100%"],
            ["3.80", "95%"],
            ["3.50", "87.5%"],
            ["3.30", "82.5%"],
            ["3.00", "75%"],
            ["2.70", "67.5%"],
            ["2.50", "62.5%"],
            ["2.00", "50%"],
          ],
        },
      },
      { tool: "percentage-calculator", text: "Work out any CGPA ÷ maximum × 100 in one step, with the formula shown." },
      { h2: "Why your university's rule matters more" },
      {
        p: "Grade points are not spread evenly across marks. On many 4.0 scales, a grade point of 4.0 starts at around 85 marks, not 100, so the straight-line method can understate or overstate what your actual marks were. That is why many universities publish a conversion table or issue a **conversion certificate** on request.",
      },
      {
        ul: [
          "**Pakistan:** each university's examinations office sets its own grading and conversion, so check your student handbook or ask the controller of examinations for an official equivalence.",
          "**India:** many universities state a formula on the transcript itself. Look for a line such as \"Equivalent percentage =\" on the back of the marksheet.",
          "**Abroad:** credential evaluators (for example for visas or postgraduate admissions) usually work from your transcript, not from a percentage you calculate yourself.",
        ],
      },
      {
        note: "If a form asks for a percentage and your university gives no rule, write the CGPA as well, for example \"3.2 / 4.0 (approx. 80%)\". It shows you are not inflating the figure.",
      },
      { h2: "10-point scale formulas" },
      {
        p: "On 10-point scales, used widely in India, two published rules come up most often:",
      },
      {
        table: {
          head: ["Rule", "Formula", "Example (CGPA 8.0)"],
          rows: [
            ["CBSE (Class 10 CGPA)", "CGPA × 9.5", "76%"],
            ["VTU (engineering)", "(CGPA − 0.75) × 10", "72.5%"],
            ["Simple proportion", "CGPA × 10", "80%"],
          ],
        },
      },
      {
        p: "The same 8.0 CGPA gives three different answers, which is exactly why you should only use a rule your own board or university has published.",
      },
      { h2: "Step by step: convert your CGPA" },
      {
        ol: [
          "Find the maximum of your scale on your transcript (4.0, 5.0 or 10).",
          "Check the transcript or university website for an official conversion formula or table.",
          "If there is one, apply it exactly as written. If not, use CGPA ÷ maximum × 100 and label the result as an estimate.",
          "Round only at the end, to one or two decimal places.",
        ],
      },
      { h2: "Don't know your CGPA yet?" },
      {
        p: "CGPA is the credit-weighted average of all your semester GPAs, not a simple average. A heavy 4-credit course counts more than a 1-credit lab. Our [CGPA Calculator](/tools/cgpa-calculator/) handles the weighting for you, and the [GPA Calculator](/tools/gpa-calculator/) works out a single semester from your grades.",
      },
      { tool: "cgpa-calculator", text: "Add each semester's GPA and credit hours to get your cumulative GPA." },
    ],
    faq: [
      { q: "What is 3.0 CGPA in percentage?", a: "Using the simple proportional method on a 4.0 scale, 3.0 ÷ 4 × 100 = 75%. Your university's own table may give a slightly different figure." },
      { q: "Is CGPA × 25 the same as the proportional method?", a: "Yes. On a 4.0 scale, multiplying by 25 is the same as dividing by 4 and multiplying by 100." },
      { q: "Is there one official HEC formula for all Pakistani universities?", a: "Grading and conversion are set by each university, so the reliable source is your own university's handbook or examinations office. Ask them for a conversion certificate if a form needs an official percentage." },
      { q: "Can I convert CGPA to percentage for a job application?", a: "Yes, but state that it is an estimate unless your university published the rule, and include the original CGPA so the employer can see both." },
    ],
    tools: ["cgpa-calculator", "percentage-calculator", "gpa-calculator"],
  },

  {
    slug: "how-to-compress-image-to-20kb",
    title: "How to Compress an Image to 20KB (Free)",
    h1: "How to Compress an Image to 20KB Online, on Mobile or Laptop",
    description:
      "Step-by-step ways to get a photo or signature under 20KB for online forms, on phone or laptop, without blurry results. Free, and your file is never uploaded.",
    keyword: "compress image to 20kb",
    category: "Images",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "The fastest way to get an image under 20KB is to crop it tightly, then let a target-size compressor try quality levels until the file fits. With the free ToolSprint 20KB tool this takes a few seconds in your browser, on phone or laptop, and the file never leaves your device.",
    body: [
      { h2: "Method 1: the 20KB compressor (any device)" },
      {
        ol: [
          "Open the [Compress Image to 20KB](/tools/compress-image-to-20kb/) tool in Chrome, Safari or any browser.",
          "Choose your photo or signature. JPG, PNG, WebP, GIF and BMP all work.",
          "Leave the target at 20KB, or type the exact limit your form shows, such as 15KB.",
          "Click **Compress image**. The tool tests quality levels and, only if needed, shrinks the pixel size in small steps.",
          "Check the final size and the preview, then download the file and upload it to your form.",
        ],
      },
      { tool: "compress-image-to-20kb", text: "Get any photo or signature under 20KB, with the real final size shown." },
      { h2: "Why 20KB is hard and how to make it easy" },
      {
        p: "A modern phone photo is often 2–5 MB, which is more than 100 times bigger than 20KB. Quality alone usually can't close that gap, so the image also has to get smaller in pixels. These steps keep the important part sharp:",
      },
      {
        ul: [
          "**Crop first.** For a signature, crop right up to the ink. For a photo, crop to head and shoulders. Every pixel you remove frees up bytes for detail that matters. Use the [Image Cropper](/tools/image-cropper/).",
          "**Use JPG, not PNG.** PNG is lossless and almost never reaches 20KB for a photo.",
          "**Plain background, good light.** Shadows, grain and busy backgrounds use up bytes fast.",
          "**Check the required pixel size.** If the form also asks for exact dimensions (for example 140 × 60 for a signature), resize to that first with the [Image Resizer](/tools/image-resizer/).",
        ],
      },
      { h2: "Method 2: Windows Paint (no internet)" },
      {
        ol: [
          "Right-click the image, choose **Open with → Paint**.",
          "Click **Resize**, choose **Pixels**, keep the aspect ratio ticked, and lower the width (try 300 for a photo or 200 for a signature).",
          "Choose **File → Save as → JPEG picture** and check the size in File Explorer.",
          "If it's still above 20KB, resize again slightly smaller.",
        ],
      },
      {
        p: "Paint has no quality slider, so you can only shrink the dimensions. That works for signatures, but faces often turn blurry before reaching 20KB. A target-size compressor balances both quality and size.",
      },
      { h2: "Method 3: on your phone" },
      {
        p: "On Android and iPhone, open the 20KB tool in your phone's browser and pick the image from your gallery or camera. Processing happens on the phone itself, so it works the same as on a laptop. Some Android galleries, Samsung's for example, also have a **Resize** option under the edit or more menu, which you can use to shrink the dimensions first.",
      },
      { h2: "What size do forms usually ask for?" },
      {
        table: {
          head: ["Upload", "Typical limit", "Best tool"],
          rows: [
            ["Signature scan", "10–20KB", "[20KB compressor](/tools/compress-image-to-20kb/)"],
            ["Small photo / thumbnail", "20–30KB", "[30KB compressor](/tools/compress-image-to-30kb/)"],
            ["Passport-style photo", "20–50KB", "[50KB compressor](/tools/compress-image-to-50kb/)"],
            ["CV or profile photo", "100KB", "[100KB compressor](/tools/compress-image-to-100kb/)"],
            ["ID card or certificate scan", "200KB", "[200KB compressor](/tools/compress-image-to-200kb/)"],
          ],
        },
      },
      {
        note: "These are common ranges, not rules. Always follow the limit printed on your own form.",
      },
      { h2: "The form still rejects my file" },
      {
        ul: [
          "**\"File too large\" by a tiny amount:** some portals count 1KB as 1,000 bytes, not 1,024. Set the target to 19KB and try again.",
          "**\"File too small\":** if the form says \"between 10KB and 20KB\", make sure the result is above the minimum. Raise the target, or use a larger crop.",
          "**Wrong format:** if the form only accepts .jpg, keep the JPG output and don't rename a PNG to .jpg.",
          "**Wrong dimensions:** resize to the exact pixel size first, then compress.",
        ],
      },
    ],
    faq: [
      { q: "How do I compress an image to 20KB without losing quality?", a: "Some quality loss is unavoidable at 20KB, but cropping tightly, using a plain background and saving as JPG keep it to a minimum. A target-size compressor picks the highest quality that still fits." },
      { q: "Can I compress a PNG to 20KB?", a: "Yes. The tool converts it to JPG (or WebP) during compression, because a lossless PNG photo rarely fits in 20KB." },
      { q: "Is it safe to compress my signature online?", a: "With ToolSprint the image is processed inside your browser and is never uploaded to a server, so your signature stays on your device." },
      { q: "How do I compress an image between 20KB and 50KB?", a: "Use the 50KB tool and check that the result is above 20KB. If it lands too low, pick a larger crop or a higher target." },
    ],
    tools: ["compress-image-to-20kb", "image-cropper", "compress-image-to-30kb", "compress-image-to-50kb"],
  },

  {
    slug: "markup-vs-margin",
    title: "Markup vs Margin: Formulas, Chart & Examples",
    h1: "Markup vs Margin: What's the Difference and How to Convert",
    description:
      "Markup is profit over cost; margin is profit over price. Learn both formulas, a conversion chart and the common pricing mistake that costs sellers money.",
    keyword: "markup vs margin",
    category: "Business",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "Markup and margin use the same profit but divide it by different numbers. **Markup** is profit as a percentage of cost. **Margin** is profit as a percentage of the selling price. A product that costs 100 and sells for 150 has a 50% markup but only a 33.3% margin.",
    body: [
      { h2: "The two formulas" },
      {
        table: {
          head: ["", "Formula", "Cost 100, price 150"],
          rows: [
            ["Profit", "Price − Cost", "50"],
            ["Markup", "Profit ÷ Cost × 100", "50 ÷ 100 = **50%**"],
            ["Margin", "Profit ÷ Price × 100", "50 ÷ 150 = **33.3%**"],
          ],
        },
      },
      {
        p: "Because the price is always bigger than the cost (when you make a profit), the margin is always smaller than the markup for the same product.",
      },
      { h2: "Markup to margin conversion chart" },
      {
        p: "Use these to convert one into the other: **Margin = Markup ÷ (1 + Markup)** and **Markup = Margin ÷ (1 − Margin)**, with both written as decimals.",
      },
      {
        table: {
          caption: "Same product, two ways of describing the profit",
          head: ["Markup", "Margin"],
          rows: [
            ["10%", "9.1%"],
            ["20%", "16.7%"],
            ["25%", "20%"],
            ["33.3%", "25%"],
            ["50%", "33.3%"],
            ["66.7%", "40%"],
            ["75%", "42.9%"],
            ["100%", "50%"],
            ["150%", "60%"],
            ["200%", "66.7%"],
          ],
        },
      },
      { tool: "markup-calculator", text: "Enter cost and markup to get the price, profit and the matching margin." },
      { h2: "The mistake that costs sellers money" },
      {
        p: "Say you want a **40% margin** on a product that costs 60. Many people add 40% to the cost: 60 × 1.4 = 84. But the margin at 84 is only (84 − 60) ÷ 84 = **28.6%**.",
      },
      {
        p: "To hit a 40% margin, divide the cost by (1 − margin): **Price = 60 ÷ (1 − 0.40) = 100**. Check: profit 40 ÷ price 100 = 40%. Mixing up the two cost this seller 16 per unit.",
      },
      {
        note: "Rule of thumb: if someone gives you a margin target, divide. If they give you a markup, multiply.",
      },
      { h2: "When to use which" },
      {
        ul: [
          "**Markup** is handy when setting prices from cost, for example a shop that adds a fixed percentage to everything it buys.",
          "**Margin** is what accountants, investors and most financial reports use, because it shows how much of each sale you keep.",
          "When talking to a supplier, partner or lender, always say which one you mean. \"30%\" means very different prices depending on the word.",
        ],
      },
      { h2: "Fees and tax change the picture" },
      {
        p: "Marketplace fees, payment fees and shipping come out of your price, so they shrink your real margin. Sales tax or VAT added on top of the price is not profit at all. The [Product Pricing Calculator](/tools/product-pricing-calculator/) includes fees when it works out the price for a target margin, and the [Profit Margin Calculator](/tools/profit-margin-calculator/) shows gross profit, margin and markup together.",
      },
      { tool: "profit-margin-calculator", text: "See gross profit, margin and markup side by side from cost and price." },
    ],
    faq: [
      { q: "Is a 50% markup the same as a 50% margin?", a: "No. A 50% markup gives a 33.3% margin. To get a 50% margin you need a 100% markup, which means doubling the cost." },
      { q: "Can margin be more than 100%?", a: "No. Margin is profit divided by price, and profit can never be larger than the price. Markup has no upper limit, so it can be 200% or more." },
      { q: "How do I calculate the selling price from a target margin?", a: "Price = Cost ÷ (1 − Margin). For a 25% margin on a cost of 30: 30 ÷ 0.75 = 40." },
      { q: "Which is better to track, markup or margin?", a: "Track margin for business health, because it compares directly across products and with industry figures. Use markup as a quick pricing shortcut if you prefer, but convert it to check the margin." },
    ],
    tools: ["markup-calculator", "profit-margin-calculator", "product-pricing-calculator"],
  },

  {
    slug: "how-to-calculate-percentage-of-marks",
    title: "How to Calculate Percentage of Marks",
    h1: "How to Calculate Percentage of Marks (All Subjects, With Examples)",
    description:
      "Find your percentage of marks for one subject or all subjects with one formula. Worked examples for 5, 6 and 7 subjects, weighted marks and common mistakes.",
    keyword: "how to calculate percentage of marks",
    category: "Students",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "To calculate your percentage of marks, add up the marks you obtained, divide by the total maximum marks, and multiply by 100. **Percentage = (Obtained marks ÷ Total marks) × 100.** For example, 425 out of 500 is 85%.",
    body: [
      { h2: "Percentage for one subject" },
      {
        p: "If you scored 68 out of 80 in a test: 68 ÷ 80 = 0.85, and 0.85 × 100 = **85%**. The maximum doesn't have to be 100. The formula works for any total.",
      },
      { h2: "Percentage for all subjects" },
      {
        ol: [
          "Add the marks you obtained in every subject.",
          "Add the maximum marks of every subject.",
          "Divide the first total by the second and multiply by 100.",
        ],
      },
      {
        table: {
          caption: "Example: 6 subjects, each out of 100",
          head: ["Subject", "Obtained", "Maximum"],
          rows: [
            ["English", "78", "100"],
            ["Urdu", "82", "100"],
            ["Mathematics", "91", "100"],
            ["Physics", "74", "100"],
            ["Chemistry", "69", "100"],
            ["Computer Science", "88", "100"],
            ["**Total**", "**482**", "**600**"],
          ],
        },
      },
      { p: "482 ÷ 600 × 100 = **80.33%**." },
      { tool: "marks-calculator", text: "Enter each subject's marks to get your total and percentage instantly." },
      { h2: "When subjects have different maximum marks" },
      {
        p: "Don't average the subject percentages. Add the raw marks instead. Suppose you got 45/50 (90%) in a practical and 120/200 (60%) in a theory paper. The simple average of 90% and 60% is 75%, but your real percentage is (45 + 120) ÷ (50 + 200) × 100 = **66%**. The bigger paper carries more weight, so adding raw marks gives the true figure.",
      },
      { h2: "Quick examples for 5, 6 and 7 subjects" },
      {
        table: {
          head: ["Subjects", "Total maximum", "Marks obtained", "Percentage"],
          rows: [
            ["5 × 100", "500", "410", "82%"],
            ["6 × 100", "600", "495", "82.5%"],
            ["7 × 100", "700", "560", "80%"],
            ["Board exam", "1100", "935", "85%"],
          ],
        },
      },
      { h2: "Common mistakes" },
      {
        ul: [
          "**Averaging percentages** when papers have different totals (see above).",
          "**Forgetting optional or practical marks** that count towards the total on your result card.",
          "**Rounding too early.** Keep all decimals until the end, then round to two places.",
          "**Using the wrong total.** Some boards exclude certain subjects from the aggregate. Use the total printed on your result card.",
        ],
      },
      { h2: "Need the marks for a target percentage?" },
      {
        p: "Flip the formula: **Marks needed = Target % × Total ÷ 100**. For 80% of 1100 you need 880 marks. The [Percentage Calculator](/tools/percentage-calculator/) does this and other percentage questions, and the [Grade Calculator](/tools/grade-calculator/) tells you what you need on a final exam to reach a target grade.",
      },
      { tool: "percentage-calculator", text: "Percent of, percent change and reverse percentages, with the working shown." },
    ],
    faq: [
      { q: "How do I calculate the percentage of marks out of 1100?", a: "Divide your obtained marks by 1100 and multiply by 100. For example, 900 ÷ 1100 × 100 = 81.82%." },
      { q: "Should I include practical marks?", a: "Include them if they are part of the total on your result card. Add the practical marks to the obtained total and their maximum to the overall total." },
      { q: "How do I calculate the percentage of marks in Excel?", a: "If the obtained total is in B2 and the maximum total in C2, use =B2/C2*100, or =B2/C2 and format the cell as a percentage." },
      { q: "Is percentage the same as percentile?", a: "No. Percentage is your share of the maximum marks. Percentile compares you with other students, for example the 90th percentile means you scored higher than 90% of candidates." },
    ],
    tools: ["marks-calculator", "percentage-calculator", "grade-calculator"],
  },

  {
    slug: "how-to-calculate-gpa-from-marks",
    title: "How to Calculate GPA From Marks (Pakistan)",
    h1: "How to Calculate GPA From Marks: Step by Step for Pakistani Universities",
    description:
      "Turn your marks into grade points and a semester GPA using credit hours. Includes a common Pakistani grading scale, a worked example and how CGPA follows.",
    keyword: "how to calculate gpa from marks",
    category: "Students",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "To calculate GPA from marks, first convert each course's marks into grade points using your university's grading scale. Then multiply each grade point by the course's credit hours, add those up, and divide by the total credit hours. **GPA = Σ(grade points × credit hours) ÷ Σ credit hours.**",
    body: [
      { h2: "Step 1: convert marks to grade points" },
      {
        p: "Every university publishes a table that maps marks (or percentages) to a letter grade and grade point. The table below is an **example** of the kind of 4.0 scale many Pakistani universities use. Yours may differ slightly, so check your student handbook or the examinations office website before relying on it.",
      },
      {
        table: {
          caption: "Example 4.0 grading scale (check your own university's table)",
          head: ["Marks", "Grade", "Grade points"],
          rows: [
            ["85–100", "A", "4.0"],
            ["80–84", "A−", "3.7"],
            ["75–79", "B+", "3.3"],
            ["71–74", "B", "3.0"],
            ["68–70", "B−", "2.7"],
            ["64–67", "C+", "2.3"],
            ["61–63", "C", "2.0"],
            ["58–60", "C−", "1.7"],
            ["54–57", "D+", "1.3"],
            ["50–53", "D", "1.0"],
            ["Below 50", "F", "0.0"],
          ],
        },
      },
      { h2: "Step 2: multiply by credit hours" },
      {
        p: "Credit hours tell you how much each course counts. A 3-credit course affects your GPA three times as much as a 1-credit lab. Multiply each course's grade points by its credit hours to get its **quality points**.",
      },
      {
        table: {
          caption: "Worked example: one semester",
          head: ["Course", "Marks", "Grade points", "Credit hours", "Quality points"],
          rows: [
            ["Calculus", "88", "4.0", "3", "12.0"],
            ["Programming", "81", "3.7", "4", "14.8"],
            ["English", "72", "3.0", "3", "9.0"],
            ["Physics", "66", "2.3", "3", "6.9"],
            ["Physics Lab", "90", "4.0", "1", "4.0"],
            ["**Total**", "", "", "**14**", "**46.7**"],
          ],
        },
      },
      { h2: "Step 3: divide to get the GPA" },
      { p: "GPA = 46.7 ÷ 14 = **3.34**. Notice the 4-credit Programming course pulls the result up more than the 1-credit lab does." },
      { tool: "gpa-calculator", text: "Pick your grading scale, add each course's grade and credit hours, and get your GPA with the working shown." },
      { h2: "From GPA to CGPA" },
      {
        p: "Your CGPA (cumulative GPA) combines every semester. It is also credit-weighted: **CGPA = total quality points of all semesters ÷ total credit hours of all semesters**. A simple average of semester GPAs is only correct when every semester has the same number of credit hours.",
      },
      { tool: "cgpa-calculator", text: "Combine semesters by GPA and credit hours to get your cumulative GPA." },
      { h2: "Common mistakes" },
      {
        ul: [
          "**Ignoring credit hours** and averaging the grade points directly.",
          "**Using another university's scale.** Grade boundaries differ, especially for A− and B+.",
          "**Counting non-credit courses**, such as some audit or pass/fail courses that your university leaves out of the GPA.",
          "**Forgetting repeated courses.** Many universities replace the old grade with the new one, so only count the latest attempt if that's your rule.",
        ],
      },
      {
        note: "Need your result as a percentage for a form? See [how to convert CGPA to percentage](/blog/cgpa-to-percentage/).",
      },
    ],
    faq: [
      { q: "Can I calculate GPA directly from percentage?", a: "Only through your university's grading scale. Convert each course's percentage into grade points with the table, then weight by credit hours. There is no single formula that works for every university." },
      { q: "What GPA is 75 marks?", a: "On the example scale above, 75 marks is a B+, worth 3.3 grade points. Check your own university's table, because boundaries vary." },
      { q: "Is a GPA of 3.0 good?", a: "3.0 is generally considered solid. Many scholarships and postgraduate programmes in Pakistan ask for at least 2.5 or 3.0 on a 4.0 scale, but always check the specific requirement." },
      { q: "Do failed courses count in GPA?", a: "Usually yes, as 0.0 grade points with their credit hours, until the course is repeated. Repeat rules differ by university." },
    ],
    tools: ["gpa-calculator", "cgpa-calculator", "grade-calculator"],
  },

  {
    slug: "reduce-photo-size-to-50kb",
    title: "Reduce Photo Size to 50KB on Mobile or PC",
    h1: "How to Reduce Photo Size to 50KB on Mobile, Laptop or iPhone",
    description:
      "Get a photo under 50KB for job, exam or passport forms on Android, iPhone or laptop. Free steps that keep faces sharp, plus fixes when a form still rejects it.",
    keyword: "how to reduce photo size to 50kb",
    category: "Images",
    published: "2026-12-10",
    updated: "2026-12-10",
    lead:
      "The simplest way to reduce a photo to 50KB on any device is to open a target-size compressor in your browser, choose the photo and set the target to 50KB. The tool finds the best quality that fits. Crop to head and shoulders first, and most phone photos fit with clear facial detail.",
    body: [
      { h2: "On Android or iPhone" },
      {
        ol: [
          "Open [Compress Image to 50KB](/tools/compress-image-to-50kb/) in Chrome or Safari on your phone.",
          "Tap **choose an image** and pick the photo from your gallery, or take a new one.",
          "Keep the 50KB target, or type the exact limit from your form.",
          "Tap **Compress image**, check the size shown, then tap **Download compressed image**.",
          "Upload the downloaded file. On iPhone it's saved to the Files app under Downloads.",
        ],
      },
      { tool: "compress-image-to-50kb", text: "Shrink a photo to 50KB or less for application forms, right in your browser." },
      { h2: "On a laptop or PC" },
      {
        p: "The same tool works in any desktop browser: drag the photo onto the page, compress and download. If you're offline, Windows **Paint** can help. Open the photo, click **Resize**, lower the width in pixels (600 is a good start for a portrait), then **Save as → JPEG**. Paint can't change quality, only dimensions, so check the file size in File Explorer and repeat if needed.",
      },
      { h2: "Get a sharper result at 50KB" },
      {
        ul: [
          "**Crop to the face.** Use the [Image Cropper](/tools/image-cropper/) to cut a head-and-shoulders frame. The face then gets most of the 50KB.",
          "**Use a plain, light background.** It compresses much better than a busy room.",
          "**Shoot in daylight.** Low-light photos are grainy, and grain wastes bytes.",
          "**Match the required dimensions** before compressing, if the form specifies them (for example 350 × 450 pixels). Use the [Image Resizer](/tools/image-resizer/).",
        ],
      },
      { h2: "Common photo size limits" },
      {
        table: {
          head: ["Requirement", "Use"],
          rows: [
            ["Under 20KB (signatures)", "[Compress to 20KB](/tools/compress-image-to-20kb/)"],
            ["Under 30KB", "[Compress to 30KB](/tools/compress-image-to-30kb/)"],
            ["Between 20KB and 50KB", "[Compress to 50KB](/tools/compress-image-to-50kb/), check it's above 20KB"],
            ["Under 100KB", "[Compress to 100KB](/tools/compress-image-to-100kb/)"],
            ["Under 200KB (document scans)", "[Compress to 200KB](/tools/compress-image-to-200kb/)"],
          ],
        },
      },
      { h2: "If the form still rejects the photo" },
      {
        ul: [
          "**Just over the limit:** the portal may count 1KB as 1,000 bytes. Set the target to 48KB.",
          "**Below the minimum size:** if the form needs at least 20KB, use a slightly larger crop so the result lands higher.",
          "**Wrong format:** keep JPG output for forms that say .jpg or .jpeg only.",
          "**Wrong dimensions:** many forms check width and height as well as file size, so resize to the stated pixels first.",
        ],
      },
      {
        note: "Your photo is processed inside your browser and is not uploaded to ToolSprint, so it's safe for ID and passport photos.",
      },
    ],
    faq: [
      { q: "How do I reduce photo size to 50KB without losing quality?", a: "Crop to the important part and use a plain background. The compressor keeps the highest quality that fits under 50KB and only reduces dimensions if it has to." },
      { q: "How do I reduce a passport photo to 50KB?", a: "Crop to the passport frame or required dimensions first, then compress to 50KB. Check the result still meets any minimum size the form sets." },
      { q: "Can I reduce photo size to 50KB in Paint?", a: "Yes, by resizing the dimensions and saving as JPEG. Paint has no quality setting, so a target-size compressor usually gives a sharper face at the same file size." },
      { q: "Does it work on iPhone?", a: "Yes. Open the tool in Safari, choose the photo, compress and download. The file is saved to Files → Downloads, ready to upload." },
    ],
    tools: ["compress-image-to-50kb", "image-cropper", "image-resizer", "compress-image-to-20kb"],
  },
];

export const postMap: Record<string, BlogPost> = Object.fromEntries(posts.map((p) => [p.slug, p]));

export function blogHref(slug: string) {
  return `/blog/${slug}/`;
}

/** Rough reading time from the text of the post (about 220 words per minute). */
export function readingMinutes(p: BlogPost) {
  const text = [
    p.lead,
    ...p.body.flatMap((b) => ("p" in b ? [b.p] : "ul" in b ? b.ul : "ol" in b ? b.ol : "note" in b ? [b.note] : "table" in b ? b.table.rows.flat() : [])),
    ...p.faq.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 220));
}

export const categoryTone: Record<BlogPost["category"], string> = { Images: "image", PDF: "pdf", Students: "student", Business: "business" };

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Posts that recommend a given tool, for linking back from tool pages. */
export function postsForTool(slug: string) {
  return posts.filter((p) => p.tools.includes(slug));
}
