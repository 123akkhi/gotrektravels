import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Kailash Mansarovar Yatra via Lipulekh: Full Guide | GoTrek Travels',
  description:
    'Everything about the Kailash Mansarovar Yatra via the Lipulekh Pass route — registration through MEA, the Dharchula road, medical fitness, cost, and what the journey actually involves.',
  openGraph: {
    title: 'Kailash Mansarovar Yatra via Lipulekh — GoTrek Travels',
    description:
      'A complete look at the government-organized Lipulekh route to Mount Kailash and Lake Mansarovar.',
    type: 'article',
  },
}


const WHATSAPP_NUMBER = "917248285767"; // +91 72482 85767, no leading + or spaces for wa.me links

const PACKAGE = {
  title: "Adi Kailash Yatra 2026",
  meta: "Delhi/Kathgodam departure · Full itinerary, permits & stays",
  src: "/gallery/adi-kailash3.webp",
  href: "/expeditions/adi-kailash/", // ⚠️ point this at your real AdiKailashPage.tsx route
  whatsappText: "Hi, I'd like to know more about the Adi Kailash Yatra 2026 package.",
};


export default function KailashMansarovarLipulekhPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 text-[#0a120a]">
      <header className="mb-12">
        <p className="mb-2 text-sm uppercase tracking-widest text-[#0a120a]/50">
          GoTrek Travels Blog
        </p>
        <h1 className="font-['Bebas_Neue'] text-5xl leading-tight">
          Kailash Mansarovar Yatra via Lipulekh
        </h1>
        <p className="mt-4 text-lg text-[#0a120a]/70">
          What the government-organized pilgrimage to Mount Kailash and Lake
          Mansarovar actually involves — route, registration, cost, and how
          it connects to the Pithoragarh border region GoTrek operates in.
        </p>
      </header>

      <section className="prose prose-lg max-w-none space-y-4">
        <h2 className="font-['Bebas_Neue'] text-3xl">The Most Sacred Circuit in the Himalaya</h2>
        <p>
          Mount Kailash and Lake Mansarovar sit just across the border in
          Tibet, but for Hindus, Jains, Buddhists, and followers of Bon, this
          is arguably the most significant pilgrimage site in the entire
          Himalaya. Kailash is regarded as the abode of Lord Shiva, and a
          single circumambulation of the peak — the parikrama, roughly 52
          kilometers around its base — is believed to absolve a lifetime's
          worth of sin. Mansarovar, the freshwater lake beneath it, is
          considered equally sacred and is where most pilgrims bathe before
          continuing to the mountain itself.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Two Routes, One Government Program</h2>
        <p>
          The Ministry of External Affairs runs the official Kailash
          Mansarovar Yatra (KMY) through two routes: one via the Lipulekh
          Pass in Uttarakhand, entering Tibet through Pithoragarh district,
          and another via the Nathu La Pass in Sikkim. The Lipulekh route is
          the older and more traditional of the two, in use for this
          pilgrimage since the 1950s, and is managed on the ground by the
          Kumaon Mandal Vikas Nigam (KMVN) with logistical support from the
          ITBP and the Uttarakhand government.
        </p>
        <p>
          This is not something a private operator can independently arrange
          — the yatra is a state-run program, selection happens through an
          official computerized draw of lots, and pilgrims cross into
          Chinese territory as part of a government-supervised batch, not an
          independent trip.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Where Things Stand for 2026</h2>
        <p>
          The yatra was suspended from 2020 through 2024, first due to the
          pandemic and then due to the lapse in cross-border arrangements
          with China. It resumed in the summer of 2025 following a
          diplomatic thaw, with the Lipulekh route reopening that June after
          a four-year gap. For 2026, the MEA scheduled the yatra across June
          to August, running 20 batches of 50 pilgrims each, split evenly
          between the Lipulekh and Nathu La routes. Applications for the 2026
          season were submitted online through the official portal, with the
          selected pilgrims informed by the MEA draw of lots.
        </p>
        <p>
          Because dates, batch numbers, and eligibility details are set
          fresh by the MEA each year, the official portal is the only
          reliable source for current registration windows — treat any
          fixed dates you read elsewhere, including here, as indicative
          rather than final for a given year.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Eligibility and Medical Fitness</h2>
        <p>
          Selection isn't only about luck — applicants also have to clear a
          medical fitness process, since the route crosses terrain above
          19,000 feet under genuinely harsh conditions. The MEA's preferred
          BMI threshold sits around 25, with some flexibility up to 27
          depending on overall health, and conditions like uncontrolled
          hypertension, cardiac disease, chronic asthma, diabetes, and
          epilepsy generally disqualify an applicant. Shortlisted candidates
          are called to Delhi for medical tests at designated hospitals
          before final confirmation.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">The Route Through Pithoragarh</h2>
        <p>
          The Lipulekh-route yatra begins in Delhi, where selected pilgrims
          report for final formalities, then travels by road through
          Uttarakhand toward Dharchula in Pithoragarh district — the same
          gateway town used for Adi Kailash and Om Parvat. From Dharchula,
          the route climbs through Sirkha, Gala, Budhi, and Gunji before
          reaching Lipulekh Pass itself, at roughly 5,200 meters, the actual
          crossing point into Tibet. In recent years this stretch has become
          largely motorable, cutting down the walking portion considerably
          compared to how the yatra used to run.
        </p>
        <p>
          On the Tibetan side, pilgrims continue to Taklakot (Purang), then
          on to Lake Mansarovar for ritual bathing, and finally to Darchen,
          the base town for the Kailash parikrama itself.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">How Long It Takes, What It Costs</h2>
        <p>
          The Lipulekh-route yatra runs about 22 to 23 days door to door,
          reflecting the road distance and the acclimatization built into
          the schedule. Costs are set by the MEA and KMVN and have generally
          run in the low lakhs of rupees per person, covering road transport,
          accommodation, permits, and the Chinese-side arrangements, though
          exact figures shift year to year and are published on the official
          portal at registration time.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Difficulty</h2>
        <p>
          Even with more of the route now motorable, this remains one of the
          more demanding pilgrimages available to Indian citizens. Altitude
          is the main factor — long stretches of the journey sit above
          4,000 meters, and the Kailash parikrama itself crosses the Dolma
          La pass at over 5,600 meters. The MEA's own fitness screening
          exists precisely because this isn't a journey to underestimate.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Why Kailash Draws Four Faiths</h2>
        <p>
          Few mountains carry the weight Kailash does across so many
          traditions at once. In Hindu belief, it's where Shiva sits in
          eternal meditation with Parvati beside him. Jains regard it as the
          place where the first Tirthankara, Rishabhadeva, attained
          liberation. Tibetan Buddhists know it as the abode of Demchok, a
          tantric deity, and Bon practitioners — followers of Tibet's
          pre-Buddhist religion — consider it the sacred nine-story swastika
          mountain at the center of their own cosmology. That layering of
          belief is part of why the mountain has never been climbed: no
          government or religious authority has permitted an ascent, and the
          summit is approached only by circling it, never standing on it.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">A Day-by-Day Look at the Lipulekh Route</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Day 1–2:</strong> Report to Delhi for final documentation, then depart by road toward Uttarakhand.</li>
          <li><strong>Day 3–4:</strong> Road journey through Almora or Pithoragarh toward Dharchula, with an overnight halt en route.</li>
          <li><strong>Day 5:</strong> Dharchula — final ITBP and administrative checks before the border stretch begins.</li>
          <li><strong>Day 6–8:</strong> Progressive movement through Sirkha, Gala, Budhi, and Gunji, with rest built in for acclimatization at altitude.</li>
          <li><strong>Day 9:</strong> Onward to Lipulekh Pass (approx. 5,200 m) and the crossing into Tibet.</li>
          <li><strong>Day 10–11:</strong> Taklakot (Purang) for rest and administrative processing on the Chinese side.</li>
          <li><strong>Day 12–13:</strong> Lake Mansarovar — ritual bathing, puja, and time at the lake itself.</li>
          <li><strong>Day 14–17:</strong> Darchen and the Kailash parikrama, typically covered over three days of walking.</li>
          <li><strong>Day 18–22:</strong> Return journey back through Taklakot, Lipulekh, and down to Dharchula, then on to Delhi.</li>
        </ul>
        <p>
          Exact day counts vary slightly by batch and by road or weather
          conditions in a given year, but this is the general shape every
          Lipulekh-route pilgrim's schedule follows.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">The Parikrama Itself</h2>
        <p>
          The circuit around Kailash is usually walked over three days.
          Pilgrims start at Darchen and pass through Yam Dwar, the
          symbolic gateway to the parikrama, before reaching Dirapuk on the
          first day, with the mountain's north face in full view. The second
          day is the hardest: a long climb over the Dolma La pass, above
          5,600 meters, where many pilgrims leave behind a small personal
          item as an offering before descending to Zuthulpuk. The third day
          is a comparatively gentle walk back down to Darchen, completing
          the circuit. Those unable to walk the full distance can arrange
          for yak or porter support on the Tibetan side, though this isn't
          something the Indian side of the yatra organizes directly.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">Weather and Conditions</h2>
        <p>
          The yatra only runs in the June-to-September window, when the
          high passes are clear enough to cross. Even then, daytime
          temperatures at Mansarovar and Kailash rarely climb much above
          15°C, and nights regularly drop below freezing. Weather can shift
          quickly at this altitude — clear mornings giving way to snow or
          sleet by afternoon isn't unusual, which is part of why the
          itinerary builds in flexible days rather than a fixed hour-by-hour
          schedule.
        </p>

        <h2 className="font-['Bebas_Neue'] text-3xl">What to Pack</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Heavy-duty thermal layers and a proper down jacket for Kailash-area nights</li>
          <li>Waterproof, broken-in trekking boots for the parikrama</li>
          <li>Prescribed altitude medication, discussed with a doctor in advance</li>
          <li>Sunscreen and UV-protection glasses — snow glare at this altitude is severe</li>
          <li>A walking stick or trekking poles for the Dolma La climb</li>
          <li>Multiple photocopies of your passport, visa, and MEA confirmation documents</li>
          <li>Modest, practical clothing appropriate for religious sites on both sides of the border</li>
        </ul>

        <h2 className="font-['Bebas_Neue'] text-3xl">Safety and Realistic Expectations</h2>
        <p>
          This yatra is demanding by design, not by accident — the MEA's
          medical screening exists because altitude sickness is a genuine
          risk on a route that spends days above 4,000 meters. Pilgrims with
          any doubt about their fitness should raise it honestly during
          screening rather than push through; batch doctors and ITBP medical
          posts along the route exist for real emergencies, but the safest
          course is always prevention through pacing and honest
          self-assessment. Anyone with a history of cardiac or respiratory
          issues should treat the MEA's disqualifying conditions list as a
          serious guideline, not a bureaucratic formality.
        </p>
        <p>
          We don't run the official government yatra — no private operator
          does — but Dharchula and the road up toward Lipulekh sit right in
          the heart of the region we work in every season. For travelers
          preparing for an MEA-selected batch, we can help with local
          logistics, accommodation, and acclimatization support around
          Pithoragarh and Dharchula before you join the official yatra
          arrangements.
        </p>
        <p>
          And for anyone not selected in the draw, or looking for a
          Kailash-adjacent pilgrimage that doesn't require government
          selection, our Adi Kailash and Om Parvat itineraries cover sacred
          ground in the very same valley, without the lottery. Reach us at{' '}
          <a href="tel:+917248285767" className="underline">
            +91 72482 85767
          </a>{' '}
          or{' '}
          <a href="mailto:mail@gotrektravels.com" className="underline">
            mail@gotrektravels.com
          </a>{' '}
          to talk through either option.
        </p>
      </section>
    </article>
  )
}
 <section className="px-6 pb-12 md:px-14">
        <h2 className="text-2xl font-semibold">Adi Kailash Yatra 2026 Package</h2>
        <div className="mt-4 max-w-sm">
          <div className="overflow-hidden rounded-xl border border-[#d4af6a]/20 bg-[#0f1a0e]">
            <Link href={PACKAGE.href} className="block">
              <div className="relative aspect-[4/3]">
                <Image
                  src={PACKAGE.src}
                  alt={PACKAGE.title}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 384px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-medium text-[#f4ead9]">{PACKAGE.title}</p>
                <p className="mt-1 text-sm text-[#f4ead9]/70">{PACKAGE.meta}</p>
              </div>
            </Link>

            <div className="flex gap-2 p-4 pt-0">
              <Link
                href={PACKAGE.href}
                className="flex-1 rounded-full border border-[#d4af6a]/50 py-2 text-center text-sm font-medium text-[#d4af6a]"
              >
                View Package
              </Link>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PACKAGE.whatsappText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] py-2 text-sm font-medium text-[#0a120a]"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.8 14.14c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.15-4.9-4.34-.14-.19-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.29.71 1.17 1.52 1.9 1.05.94 1.93 1.23 2.21 1.37.28.14.45.12.61-.07.17-.19.7-.82.89-1.1.19-.29.38-.24.63-.14.26.09 1.65.78 1.93.92.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>