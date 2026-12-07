# Handoff: Udyam registration → Meta Business verification

Goal: register **Shri Shyam Software Solutions** as a sole proprietorship on Udyam. Use the certificate as the
official document that Meta checks against `shubhamgoyal.in` and your Meta Business Portfolio.

Status (7 Dec 2026): the website is ready on branch `shubhamgoyal-in`. It shows the business name, Privacy and Terms
pages, and a contact block. The address, phone and Udyam number are left blank until you have the certificate.

---

## 1. Register on Udyam (you, about 30 minutes, free)

**Use only the official portal: https://udyamregistration.gov.in.** Sites like "udyam-registration.org" or
"msmeregistration.in" charge fees and are not government sites. Registration costs nothing.

On the home page, choose **"For New Entrepreneurs who are not Registered yet as MSME"**.

### Keep these ready

| Item | Notes |
|---|---|
| Your Aadhaar number | The mobile number linked to it gets the OTP |
| Your PAN | Must be the proprietor's (your) PAN, with the name matching Aadhaar |
| Bank account number + IFSC | Your personal savings account is accepted for a proprietorship |
| Business address | Your home address is fine. **Write it exactly as you want it on the website.** |
| Mobile number + email | Use the ones you want Meta and clients to see |

### Form answers

| Field | What to enter |
|---|---|
| Type of organisation | **Proprietary** |
| Name of enterprise | **Shri Shyam Software Solutions**. Check the spelling before submitting. "Shri" vs "Sri" matters to Meta. |
| Social category / gender / specially abled | Your own details |
| Plant / unit name and location | Same name; your business address |
| Official address of enterprise | Same address, with PIN code |
| Date of incorporation / commencement | The date you started freelancing or today's date |
| Previous registration (EM-II / UAM) | No |
| GSTIN | "No" / not applicable. GST isn't required below ₹20 lakh turnover for services. |
| ITR filed for previous year? | Answer truthfully. Turnover and investment can be 0 for a new business. |
| Major activity | **Services** |
| NIC code | **62011**: Writing, modifying, testing of computer programs to meet the needs of a particular client. Optionally add **62013** (web-page designing) and **62020** (computer consultancy). |
| Persons employed | 1 (yourself) |
| Investment in plant & machinery / equipment | Your laptop's value, or 0 |
| Turnover | Your actual figure, or 0 |
| Interested in GeM / TReDS / NSIC | Optional, "No" is fine |
| District Industries Centre (DIC) | Auto-selected from your address |

Submit with the final OTP. You'll get a **Udyam Registration Number** (`UDYAM-XX-00-0000000`) right away. The
certificate PDF arrives by email, usually within a few days. You can also print it from the portal using
"Print / Verify → Print Udyam Certificate".

---

## 2. Update the website (me or you, 5 minutes)

Open `src/data/profile.yaml` and fill the `business:` block **by copying from the certificate**:

```yaml
  business:
    name: Shri Shyam Software Solutions      # exactly as printed on the certificate
    udyam: UDYAM-XX-00-0000000
    address: "<full address from the certificate, including PIN>"
    phone: "+91 ..."
    email: 22shubh22@gmail.com
```

Empty fields stay hidden, so the site never shows placeholder text. Then push to `main`, and the site redeploys.

---

## 3. Point the domain at the site (you, one-time)

**GoDaddy → My Products → shubhamgoyal.in → DNS:**
1. Delete the existing `A` records for `@`. They currently point at GoDaddy's parking page.
2. Add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
3. Add a `CNAME` record: `www` → `22shubh22.github.io`.

**GitHub → 22shubh22/my-portfolio → Settings → Pages:**
1. Custom domain: `shubhamgoyal.in`, then Save. The `public/CNAME` file keeps this setting across deploys.
2. When the DNS check passes (minutes to a few hours), tick **Enforce HTTPS**.

Check: `https://shubhamgoyal.in` should show the portfolio, with the business block at the bottom and Privacy/Terms
links in the footer.

---

## 4. Meta Business Portfolio (you)

Go to **business.facebook.com → Settings → Business info**. Before you submit verification:

- **Business name:** exactly as on the Udyam certificate.
- **Address, phone:** exactly as on the certificate.
- **Website:** `https://shubhamgoyal.in`

**Domain verification** (Settings → Brand safety → Domains → Add `shubhamgoyal.in`):
- Choose **"Meta-tag verification"** and copy only the `content="..."` value.
- Paste it into `metaVerification:` in `src/data/profile.yaml`, push, wait for the deploy, then click **Verify** in
  Meta.

**Business verification** (Settings → Security centre → Start verification):
- Document: the **Udyam Registration Certificate** PDF.
- Contact method: phone, or the domain verification you just did.
- Review usually takes 2–14 days. If Meta rejects it, the message says which field didn't match. Fix that field on
  the website and in the portfolio, then resubmit.

---

## While you wait

- The WhatsApp Cloud API works **without** business verification, with limits: a test number, about 250
  business-initiated conversations a day, and up to 2 phone numbers. Development on `whatsapp-shopify` can continue.
- **Optional:** get an email address on the domain, such as `contact@shubhamgoyal.in`. Free options are Cloudflare
  Email Routing (requires moving DNS to Cloudflare) or Zoho Mail's free plan. It looks more professional and gives
  Meta another way to verify you, but it isn't required.

## Checklist

- [ ] Udyam registration submitted, number noted
- [ ] Udyam certificate PDF downloaded
- [ ] `profile.yaml` business block filled from the certificate and pushed
- [ ] GoDaddy DNS records changed
- [ ] GitHub Pages custom domain set, HTTPS enforced
- [ ] Meta Business info updated to match the certificate
- [ ] Meta domain verification (meta tag) done
- [ ] Meta business verification submitted
