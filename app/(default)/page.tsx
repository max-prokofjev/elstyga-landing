import React from "react";

import Hero from '@/components/hero'
import Services from '@/components/services'
import Contacts from '@/components/contacts'
import Zigzag from '@/components/zigzag'
import BlogPreview from '@/components/blog-preview'
import { EMAIL, PHONE, PHONE_DISPLAY, SITE_URL } from '@/lib/site'
import { serviceCategories } from '@/lib/services-data'

export const metadata = {
    title: 'Elektrikas Vilniuje: elektros darbai ir instaliacija | Elstyga',
    description: 'Elektrikas Vilniuje namams ir verslui: elektros instaliacija, ESO rangovo aktas, įžeminimas ir žaibosauga, elektros matavimai. Skambinkite ' + PHONE_DISPLAY + '.',
}

const faq = [
    {
        question: 'Kokius elektros darbus atlieka Elstyga Vilniuje?',
        answer: 'Atliekame elektros instaliaciją ir kabelių tiesimą, įžeminimo ir žaibosaugos įrengimą, daugiabučių bei pramoninių ir administracinių pastatų instaliacijos darbus, elektros įrenginių bandymus ir matavimus (izoliacijos, įžeminimo varžos), taip pat tinklo priežiūrą ir dokumentacijos rengimą.',
    },
    {
        question: 'Ar rengiate ESO rangovo aktą?',
        answer: 'Taip. Turime teisę vykdyti darbus ESO tinkle, rengiame ir pateikiame rangovo aktą. Tikslią tvarką ir reikalavimus konkrečiam objektui skelbia ESO, todėl juos aptariame prieš pradedant darbus.',
    },
    {
        question: 'Ar dirbate su privačiais namais ir su įmonėmis?',
        answer: 'Dirbame ir su privačiais užsakovais, ir su įmonėmis: namais, butais, daugiabučiais bei administraciniais ir pramoniniais pastatais.',
    },
    {
        question: 'Kaip užsisakyti elektriko paslaugas?',
        answer: 'Paskambinkite telefonu ' + PHONE_DISPLAY + ' arba parašykite užklausą svetainės kontaktų formoje ar el. paštu ' + EMAIL + '. Trumpai aprašykite objektą ir darbus, tuomet aptarsime tolesnius veiksmus.',
    },
]

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    '@id': SITE_URL,
    name: 'Elstyga',
    description: 'Elektrikas Vilniuje: elektros instaliacijos paslaugos namams ir verslui.',
    url: SITE_URL,
    telephone: PHONE,
    email: EMAIL,
    image: 'https://elstyga.lt/logo.png',
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Vilnius',
        addressCountry: 'LT',
    },
    geo: {
        '@type': 'GeoCoordinates',
        latitude: '54.68916',
        longitude: '25.27989',
    },
    openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
    },
    areaServed: {
        '@type': 'City',
        name: 'Vilnius',
    },
    sameAs: [
        'https://rekvizitai.vz.lt/imone/elstyga/',
    ],
    serviceType: [
        'Elektros instaliacija',
        'Elektros montavimas',
        'Elektros gedimų šalinimas',
        'Apšvietimo sprendimai',
    ],
    hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Elstyga paslaugos',
        itemListElement: serviceCategories.map((category) => ({
            '@type': 'OfferCatalog',
            name: category.title,
            itemListElement: category.services.map((service) => ({
                '@type': 'Offer',
                itemOffered: {
                    '@type': 'Service',
                    name: service.title,
                    ...(service.description && { description: service.description }),
                },
            })),
        })),
    },
}

const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
        },
    })),
}

function Faq() {
    return (
        <section className="relative py-12 md:py-20" aria-label="Dažniausiai užduodami klausimai">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <h2 className="h2 text-slate-800 mb-8 text-center">Dažniausiai užduodami klausimai</h2>
                <div className="space-y-4">
                    {faq.map((item) => (
                        <details
                            key={item.question}
                            className="group bg-gray-50 rounded-2xl border border-slate-200 px-6 py-4"
                        >
                            <summary className="flex items-center justify-between cursor-pointer list-none font-poppins font-semibold text-slate-800 marker:hidden [&::-webkit-details-marker]:hidden">
                                {item.question}
                                <svg
                                    className="w-5 h-5 ml-4 shrink-0 text-blue-500 transition-transform duration-200 group-open:rotate-180"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </summary>
                            <p className="mt-3 text-slate-600 leading-relaxed">{item.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default function Home() {
    return (<>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <Hero/>
            <Services/>
            <Zigzag/>
            <BlogPreview/>
            <Faq/>
            <Contacts/>
        </>
    )
}
