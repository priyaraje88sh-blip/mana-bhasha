"""Generate the legal pages Razorpay asks for: legal/terms.html, privacy.html, refund.html, shipping.html, contact.html.
Fill DETAILS (from the owner) then run:  python3 tools/make_legal.py
Nothing is published until the owner has confirmed every detail."""
import os, html, datetime, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "legal")

DETAILS = {
    "legal_name": "PRIYA DARUVURI",   # name exactly as on PAN (owner confirmed 2026-11-30; Razorpay account in her name)
    "email": "priyaraje88sh@gmail.com",                  # public support email (owner allowed)
    "phone": "+91 83099 24018",                          # public phone
    "address": "House No. 905, H Street, JJ Nagar, Korukkupet (near AEM Matriculation School), Chennai – 600021, Tamil Nadu, India",
}
missing = [k for k, v in DETAILS.items() if not v.strip()]
if missing:
    sys.exit("Fill these first: " + ", ".join(missing))

D = {k: html.escape(v) for k, v in DETAILS.items()}
TODAY = datetime.date.today().strftime("%B %d, %Y")

PAGE = """<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} – Mana Bhasha</title><meta name="robots" content="index,follow"><link rel="icon" href="../icons/icon.svg">
<style>body{{font:16px/1.6 system-ui,sans-serif;max-width:760px;margin:0 auto;padding:16px;color:#2b2140;background:#fff8ef}}
header a{{color:#ff7a59;font-weight:700;text-decoration:none}}h1{{margin:.6em 0 .2em}}h2{{margin-top:1.4em}}nav a{{margin-right:12px;font-size:14px}}.d{{opacity:.6;font-size:14px}}</style></head>
<body><header><a href="../">← మన భాష · Mana Bhasha</a></header>
<h1>{title}</h1><p class="d">Last updated: {today}</p>{body}
<hr><nav><a href="pricing.html">Pricing</a><a href="terms.html">Terms</a><a href="privacy.html">Privacy</a><a href="refund.html">Refund &amp; Cancellation</a><a href="shipping.html">Delivery</a><a href="contact.html">Contact</a></nav>
<p class="d">Mana Bhasha is operated by {legal_name}, India.</p></body></html>"""

PAGES = {
"pricing": ("Pricing and Plans", """
<p>Mana Bhasha is an online Telugu learning course for children and adults. Learners can try the <b>first world and the first lesson of every world for free</b>, with no sign-up.</p>
<h2>Family plan — yearly</h2><p><b>US $99 per year</b>. One subscription for every child and grown-up in your home. Includes every world, every lesson, games, tests, spoken teacher voice, songs and poems, parent corner and the completion certificate. New lessons are added through the year.</p>
<h2>Monthly plan</h2><p><b>US $12.99 per month</b>. The same full course, month to month. Cancel any time.</p>
<h2>What you get</h2><p>Letters, vowel and consonant signs, joined letters, 400+ everyday words, conversations, grammar and sentence building, real-life and professional Telugu, short stories, songs, poems and proverbs, with a teacher’s voice on every lesson, practice games and tests.</p>
<h2>Payment, refunds and delivery</h2><p>Payments are processed securely by Razorpay. Access is digital and starts immediately after payment. If you are not happy, email {email} within 7 days of your first payment for a full refund — see our <a href="refund.html">Refund and Cancellation Policy</a>.</p>
<p>Prices are in US dollars and may change; the price you see at checkout is the price you pay.</p>"""),
"terms": ("Terms and Conditions", """
<p>Welcome to Mana Bhasha (“we”, “us”), a website and app operated by <b>{legal_name}</b>, India, that helps children and adults learn Indian languages at home. By using mana-bhasha.pages.dev (the “Service”) you agree to these terms.</p>
<h2>1. The Service</h2><p>The first learning world is free. The full course (all worlds, tests and certificate) needs a paid subscription (monthly or yearly), priced in US dollars as shown on the Plans page at the time of purchase.</p>
<h2>2. Who can buy</h2><p>Purchases must be made by a parent, guardian or adult. Children use the Service under the supervision of a parent or guardian.</p>
<h2>3. Subscriptions and payment</h2><p>Payments are processed securely by Razorpay. We never see or store your card details. Subscriptions renew at the end of each period until cancelled. You can cancel any time (see Refund &amp; Cancellation Policy); access continues until the end of the period you paid for.</p>
<h2>4. Our content</h2><p>All lessons, artwork, audio and text are owned by or licensed to us. You may use them for personal, non-commercial learning. Do not copy, resell or redistribute them. Third-party components are credited in the app (About page).</p>
<h2>5. Certificates</h2><p>The certificate is a Mana Bhasha course certificate. It is not a school, board or university qualification or credit.</p>
<h2>6. Accuracy and availability</h2><p>We work hard to make every letter, word, pronunciation and translation correct, but language learning content may contain mistakes. Please tell us at {email} and we will fix them. The Service is provided “as is”; we do not guarantee uninterrupted access.</p>
<h2>7. Limitation of liability</h2><p>To the extent permitted by law, our total liability to you is limited to the amount you paid us in the 12 months before the claim.</p>
<h2>8. Changes</h2><p>We may update these terms or the Service. Material changes will be posted on this page.</p>
<h2>9. Governing law</h2><p>These terms are governed by the laws of India. Courts in India have jurisdiction.</p>
<h2>10. Contact</h2><p>{legal_name} · {address} · {email} · {phone}</p>"""),
"privacy": ("Privacy Policy", """
<p>Your child’s privacy comes first. This policy explains what Mana Bhasha (operated by <b>{legal_name}</b>, India) does and does not collect.</p>
<h2>1. Children’s data</h2><p>We do <b>not</b> collect any personal information from children: no names, no accounts, no photos, no location, no voice recordings, no advertising identifiers. The app is designed to comply with the U.S. Children’s Online Privacy Protection Act (COPPA) and similar laws. Children never need to type anything about themselves.</p>
<h2>2. Learning progress</h2><p>Stars, completed lessons and test results are stored only on your own device (browser local storage). We cannot see them. Clearing your browser data removes them. If you type a name for the certificate, it stays on your device.</p>
<h2>3. Parents’ information</h2><p>If you buy a subscription, the payment provider Razorpay collects your email, payment and billing details to process the payment. We receive only confirmation of payment and your email address, which we use for receipts, subscription notices and support. We do not sell or share it for advertising.</p>
<h2>4. Cookies and tracking</h2><p>We do not use advertising cookies or third-party trackers. The website host (Cloudflare) may process standard technical logs such as IP address to deliver and protect the site.</p>
<h2>5. Your rights</h2><p>You may ask us to access, correct or delete the parent email we hold by writing to {email}. We will respond within 30 days.</p>
<h2>6. Changes and contact</h2><p>We will post any changes here. Questions: {legal_name} · {address} · {email} · {phone}</p>"""),
"refund": ("Refund and Cancellation Policy", """
<h2>Cancel any time</h2><p>You can cancel your subscription at any time by emailing {email} from the address used at purchase. Cancellation stops future renewals; you keep access until the end of the period already paid.</p>
<h2>7-day money-back guarantee</h2><p>If you are not happy, email {email} within <b>7 days of your first payment</b> and we will refund the full amount, no questions asked. This applies to your first monthly or first yearly purchase.</p>
<h2>After 7 days</h2><p>Renewal payments and payments older than 7 days are not refundable, except where required by law or where the Service was unavailable through our fault.</p>
<h2>How refunds are paid</h2><p>Refunds go back to the original payment method through Razorpay and normally reach you within 5–10 business days, depending on your bank.</p>
<h2>Contact</h2><p>{legal_name} · {email} · {phone}</p>"""),
"shipping": ("Shipping and Delivery Policy", """
<p>Mana Bhasha is a <b>digital service</b>. No physical goods are shipped.</p>
<p>Access to the full course is activated on this website immediately after your payment is confirmed, usually within a few minutes. If access is not activated within 24 hours, email {email} and we will fix it or refund you.</p>
<p>The service works on any modern phone, tablet or computer with a web browser, and works offline after the first visit.</p>
<p>{legal_name} · {email} · {phone}</p>"""),
"contact": ("Contact Us", """
<p>We are happy to help — questions, corrections, billing, refunds.</p>
<p><b>Business name:</b> {legal_name}<br><b>Email:</b> <a href="mailto:{email}">{email}</a><br><b>Phone:</b> {phone}<br><b>Address:</b> {address}</p>
<p>We usually reply within 2 business days.</p>"""),
}

os.makedirs(OUT, exist_ok=True)
for name, (title, body) in PAGES.items():
    with open(os.path.join(OUT, name + ".html"), "w", encoding="utf-8") as f:
        f.write(PAGE.format(title=title, today=TODAY, body=body.format(**D), **D))
print("wrote", len(PAGES), "pages in", OUT)
