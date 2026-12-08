# VaniSetu — Round 3 Judge Script (90 Seconds)

## Pre-Stage Checklist (Assume Venue Wi-Fi Fails)
- [ ] Primary phone/laptop on **personal mobile hotspot** (never depend on venue Wi-Fi).
- [ ] **Backup device** loaded with `https://<your-vercel-url>/?demo=1` (preloaded Bhojpuri ↔ Tamil sample).
- [ ] **90-second phone-shot backup video** with captions open in a ready tab/gallery.
- [ ] Verify server keys active via `/api/health` (`wispr: true`, `ai: true`, `tts: true`).
- [ ] Sound volume at 90%+; test **Hear voice guide** before walking up.

---

## 90-Second Demo Flow (One Story: Bhojpuri Worker ↔ Tamil Supervisor)

### 1. Hook (15s)
> "70 million construction workers speak fluently, yet every digital tool assumes English typing. Watch a Bhojpuri worker and a Tamil supervisor settle a loose scaffold and ₹750 daily wage in seconds—zero reading, zero typing."

### 2. Three Live Test Phrases & Expected Outcomes

| Step | Speaker & Action | Exact Test Input | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **Beat 1: Messy Hinglish → Wispr Flow Hero (20s)** | Hold **Worker (भोजपुरी)** button (or trigger **15s Wispr Hero Beat** inside **Demo** if room is noisy) | *"अरे भाई, uhh, matlab aaj ki dihadi, umm, 750 rupaye aur do ghante overtime UPI pe bhejna, theek hai?"* | • Wispr Flow removes fillers (`uhh`, `matlab`, `umm`) using the 21-term Bharat dictionary.<br>• Card highlights **`Wispr Flow cleaned`**, `Site terms` (`dihadi`, `overtime`, `UPI`), **`₹750`**, **`2h OT`**.<br>• Speaks Tamil aloud + tap **Show** for fullscreen Billboard. |
| **Beat 2: Supervisor 1-Tap Reply + Safety Guard (20s)** | Tap **Reply (தமிழ்)** quick-reply chip OR hold **Local (தமிழ்)** | Tap `இப்போ ஏற்பாடு பண்றேன்` *(or speak: "ரெண்டு மணி நேரம் ஓவர் டைம் சேர்த்து அனுப்புறேன்")* | • Immediately speaks confirmation back in **Bhojpuri (`hi-IN`)**.<br>• Tap **Got it (बुझा गइल)** to mark agreement in the Shift Ledger. |
| **Beat 3: Safety Guard + Spoken Shift Ledger (20s)** | Open **Settings** (hold gear 1s) → Text trial OR speak unscripted phrase without AI | *"bhai kal kaam par aana hai"* *(when testing Guided Mode)* | • **Never auto-speaks a low-confidence guess.**<br>• Shows **"Did you mean?"** picture confirmation card.<br>• Open **Shift log** → tap **हिसाब सुनीं (Hear summary)** to hear ₹750 + 2h OT read back aloud in **Bhojpuri**, or tap **WhatsApp** receipt. |

---

## Judge Q&A Rapid Counters
1. **"Why not Google Translate Conversation Mode?"**
   - *Answer:* Google Translate assumes literacy, typing, and cloud connectivity. VaniSetu gives zero-literacy picture guides with audio previews, a 21-term Wispr construction dictionary, a strict `"Did you mean?"` guard against wrong medical/safety guesses, and a **spoken Shift Safety & Pay Ledger**.
2. **"What happens if Wispr Flow or internet drops on a basement site?"**
   - *Answer:* Wispr failure auto-downgrades to Whisper on the same WAV or Device STT, and zero internet switches cleanly to 40 Guided Scenarios with Indian spoken number-word parsing (`सात सौ पचास` → `₹750`).
3. **"Why is Settings locked behind a 1-second hold?"**
   - *Answer:* So a non-English-reading worker never accidentally taps into API keys or breaks setup on site.
