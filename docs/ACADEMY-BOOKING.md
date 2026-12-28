# Academy catalogue and CEO masterclass

Editable content is in `js/academy-catalog.js`; course availability stays `false` until a launch is confirmed. The existing course URLs are preserved. Process Automation uses the new `academy-cursos/academy-automatizacion-procesos-comerciales.html` route. The CEO masterclass keeps `academy-cursos/academy-diagnostico-digital-ceos.html`.

Run `node scripts/build-academy.cjs` to rebuild only Academy, its six course pages and the masterclass in both languages. It updates the corresponding SEO catalogue entries and adds the new course to the sitemap. Other pages and unrelated sections of the Academy landing page are not rebuilt.

## Calendly configuration still required

The user confirmed the existing URL: `https://calendly.com/trendmakers/30min`. Its public page still identifies the event as **Free 30 minutes meeting** (checked 2026-12-23). Do not advertise a 90-minute masterclass and send visitors to an unconfirmed 30-minute booking.

1. In Calendly, change this event to **90 minutes**, or supply the correct dedicated 90-minute event URL.
2. Confirm it is a **free, individual session**, delivered by video call. Configure the video meeting location and actual availability in Calendly.
3. In `js/academy-booking-config.js`, keep the confirmed event URL, keep `durationMinutes: 90`, and set `eventConfirmed: true` only after the event duration is checked. The slug may remain `30min` if Calendly preserves the existing URL; the duration is determined by the event settings, not its slug.
4. Configure these invitee fields in Calendly. The website does not silently create external event questions:

| Field | Configuration |
| --- | --- |
| Name and surname | Standard name field, required |
| Corporate email | Standard email field, required; ask invitees to use their corporate address in the event instructions |
| Company | Custom short answer, required |
| Position | Custom short answer, required |
| Website or business profile | Custom short answer, optional |
| Industry | Custom short answer or selection, optional |
| Main business challenge | Custom answer, required |

Do not request financial documents, confidential financial information or sensitive uploads. The `bookingFields` list documents the intended external configuration; it does not modify Calendly.

Once confirmed, both booking CTAs open the same accessible embedded Calendly dialog. Until then, they open a clear availability message with an email alternative. They do not load the old 30-minute calendar, collect an unhandled form or claim that a reservation has been made. The secondary banner button always opens the masterclass information page independently of course availability.

The six conventional courses remain **Próximamente / Coming soon**. Their information buttons use course-specific email requests; they do not imply that enrollment or payment is open.
