"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function SEOContentSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const seoContent = {
    intro: "Puramente International Jewel is a 925 sterling silver jewelry manufacturer based in Jaipur, working with boutiques, online brands, retailers and designers all over the world. Drawing inspiration from the craft traditions of Johari Bazaar, our craftsmanship & manufacturing help us deliver collections that are quality-assured, timely, and at a fair price. As the jewelry manufacturer India buyers trust, we understand the needs of international brands: reliable lead time, reliable communication, and repeatable quality and design to meet your requirements. Whether you are starting your first line or growing a successful label, we are your team. We are also a trustworthy source for wholesale gemstone jewelry in India which is available in Indian rings, earrings, necklaces, and bracelets with natural gemstones.",
    sections: [
      {
        title: "Here is what we offer:",
        description: `Design: Bring us your sketches or concept photos or trend ideas and we will develop production-ready designs; our sketches will be quickly sent to you to be reviewed.

Manufacturing: Our experienced craftsmen do the casting, stone setting, finishing and plating of the piece in our own on site Jaipur atelier, where quality checks are conducted at every stage.

Export: We pack with care and arrange your consignment for shipments to over 40 countries.

Are you ready to get started? We'll share your requirements and receive your detailed quote back to you within 24 Business Hours! Call us today and let us create your next collection.`
      },
      {
        title: "About Puramente Jewel",
        description: `Jaipur has been known as the gemstone capital of India for centuries. There are artisans who have passed their skills from generation to generation in the lanes of Johari Bazaar, such as cutters, setters, and silversmiths. It's out of respect for this heritage that Puramente International Jewel was born. We are a jewelry manufacturer in Jaipur, keeping the traditional craft alive and making it suitable to the requirements of the modern day International buyers.

We started from a simple premise that craftsmanship from India must be given a global platform and that international shoppers must not face confusion, delay or compromise while working with Jaipur makers. From humble beginnings to a full-fledged export house, it has all come from good business morality and recommendations from longtime partners.

For each piece, a team of designers, mold makers, casters, stone setters, polishers and quality inspectors stand behind the product. Our artisans have years of experience in the craft and each piece is handcrafted in our Jaipur atelier. We will suggest you o order though our merchandised and exporter, because hey can coordinate with yiu and send you samples and documents.

Our values guide every decision we make:

• Integrity: We always say truth and honest to you, and communicate honestly.
• Craftsmanship: Quality is never sacrificed for speed.
• Fair work: The workplace is safe, respectful and fair for our artisans.
• Responsibility: We select materials and methods which have respect for people and the planet.

These values are the same for any retailer or brand looking for Wholesale Gemstone Jewelry India – a partner you can count on for years, not just for this order.`
      },
      {
        title: "What We Make",
        description: `Our collections at Puramente International Jewel are developed around 3 materials: 925 sterling silver, natural gemstones and gold vermeil. Sterling silver is durable and shiny. Colours and character are provided by the gemstones, and warm gold at an affordable cost is offered by the gold vermeil. We, gemstone jewelry manufacturer in India, use these materials and assemble them to create beautiful pieces of jewellery for wear and marketability according to the choice of India brands.

Necklaces
Pendant necklace is a type of jewelry that includes fine chains necklace, layering necklace and statement necklace as well as chokers. The selection of colors and clearness is given importance by us such as moonstones, amethysts, labradoresites and turquoises. All necklaces are completed with a robust clasp and rounded ends for everyday wear.

Rings
Whether it's a stackable ring, cocktail ring, solitaire ring, or adjustable ring, our rings can be worn all day long and all year round. We manufacture in normal international sizes and can customise to your market's size requirements. Prongs and bezels are securely in place for long-lasting durability.

Earrings
One of our most popular earring styles are studs, hoops, huggies, dangles and drop earrings. We maintain a balance between weight and design so that even huge styles are still comfortable. Our gold vermeil jewelry earrings are particularly popular with boutiques which wish a high-quality look at an affordable cost.

Bracelets
We create chain bracelets, bangles, cuffs, tennis bracelets and bracelets with beaded gemstone. Closures are strength-tested and each one is smooth enough to fit the skin.

Every category can be produced in sterling silver or gold vermeil jewelry finishes. Look through our collections, or give us your own ideas to develop.`
      },
      {
        title: "Custom Jewelry Manufacturing",
        description: `Custom jewelry is jewelry that is made to your design; it is not picked from a set catalog. We design and create it for you and use stones, metal, size and finish to your liking. We are a custom jewelry manufacturer who will help you realize your piece from an idea, a sketch or even a reference photo that will reflect your brand.

Our process is simple and transparent:

• Brief: Current concept, ideas for inspiration pictures, and prices per unit count.
• Design: A designer creates an initial design concept like a sketch or 3D model usually within 48 hours.
• Sample: When approved, we'll prepare an example of yours so that it can be checked by you regarding its quality and appearance.
• Changes: We continuously improve the details, from stone size, weight, plating, and clasp, until you are 100% satisfied.
• Bulk production: Once the sample has been approved, it is time to go into full production, and quality control is managed consistently.

There are many types of buyers that like to order custom work. Independent shops use it to create their own brand and unique style that is difficult to replicate. It also offers online brands and Etsy sellers a way to launch new styles in a timely fashion. Stylists and fashion designers use it to create their capsule collections, and corporate gifting companies, as well as those selling bridal outfits, use it to create special items.

We also cater to those who are concerned about responsible production when buying. As a Sustainable Jewelry Manufacturer India that brands can rely on, we can discuss recycled metal, ethically sourced stones and low-waste production for your custom range.

Have a design in mind? Give us your short one, and we will make it come to life.`
      },
      {
        title: "Private Label Jewelry",
        description: `Private label refers to our production of jewelry under your brand name. You are the only one your customers know you as, and we work behind the scenes for design support, production and quality control. It's the quickest method to construct a jewelry brand without having a factory. We understand that, as a private label jewelry manufacturer, this process can be difficult for new as well as established brands, and we make it easy for you.

With our Private label silver jewelry manufacturer India service, you receive:

• Brand name stamp: The branding or logo of your company being engraved or stamped on every item.
• Packaging: Pouches, boxes, tags, and cards with your branding.
• Special colours: Stone and finish combinations that are exclusive.
• Easy repeat orders: Consistent quality and no need for best sellers to run out.

Often, new brands ask themselves how many designs they need to start. Typically, we recommend two or three designs starting with approximately 15-25 earrings, rings and pendants. This allows your customers some options, but without needing to spend too much money initially. Then new styles are added each season according to the sellability of the product.

Confidentiality matters to us. Your designs, logos, and sketches are kept confidential. We do not sell your exclusive designs under any other name or give them to other buyers. We are glad to discuss creating a written confidentiality agreement if you need this.

Create a brand of your own and manufacture it with a partner who sees it as their own.`
      },
      {
        title: "OEM and ODM Manufacturing",
        description: `Many people are confused by using "OEM" vs "ODM". Understanding this way helps to choose an appropriate direction for a company. OEM stands for Original Equipment Manufacturer in the context of manufacturing companies. As a jeweler of our own making (OEM), we make custom-made pieces based on your designs. You send the sketch, CAD, sample, or technical information, and they make it exactly to your specifications. The design is all yours.

Original Design Manufacturing is a term used to describe the manufacture of an original design. We are an ODM jewelry manufacturer, designing the jewellery based on the latest trends and the type of target audience, and then manufacturing the jewellery for you. You can choose from our ready-to-go designs or ask for changes, and we can make it happen for both design and manufacturing.

The principal difference is who is in control of the design. With OEM, it is your designs and our production. For ODM, we design and build, and you pick and brand.

When is each one suitable? If you have a designer in-house, a very specific concept or a product you already have, you should select OEM. When you are new to the market, want to launch fast, or want to take advantage of our design experience without having to hire a design team, then choose ODM.

Many clients have both! They begin with ODM to fill up their range quickly and then start incorporating OEM pieces when the brand becomes prominent. Let us know what your position is, and we'll give you the best way.`
      },
      {
        title: "Our Manufacturing Process",
        description: `Each item we produce goes through a process of eight carefully controlled stages. In this process, traditional handmade sterling silver techniques are joined with the latest technology, and this is how we provide Sustainable Gemstone Jewelry and reliable results as a Custom Jewelry Manufacturer India that clients trust.

1. Design
We create a sketch or 3D model based on your brief by our designers. Before we proceed to testing proportions, weights, and fits.

2. Mold
Successful designs are translated into accurate moulds. This will enable us to produce the same quality in bulk.

3. Casting
Molten silver is poured in a mold for cooling purposes. After that, they cleaned up and checked out of any defect from it.

4. Stone Setting
Each gemstone is set in place by hand and firmly in place with bezels or prongs. Colours and sizes of the stones are matched prior to setting.

5. Finishing
Pieces are filed, sanded and polished for smoothness. This step provides the comfortable feel and long-lasting shine to jewelry.

6. Gold Vermeil Plating
Over sterling silver, pieces are heavily gold-plated when necessary. This provides a luxurious feel and good durability.

7. Hallmark and Quality Check
All pieces are stamped and tested for finish, stone security, weight, and clasp action.

8. Packing and Dispatch
Approved pieces are cleaned, packed safely, and prepared according to the necessary documentation for shipment.`
      },
      {
        title: "Sustainable Jewelry",
        description: `Responsibility is not just a fad for us. It's how we do things on a day-to-day basis. Indian buyers can feel confident in us as a sustainable jewelry manufacturer in India because we are dedicated to four areas where we can make a difference.

• Recycled Silver: Using recycled silver jewelry product also reduces the need for new mining so therefore the impact on the environment has also been reduced. Using recycled silver is equivalent to using new silver in terms of quality and performance. If this is important for your brand please inform us how much recycled silver (percentage) you require and we can check what we are able to supply to you.

• Gemstone Sourcing: We buy from reputable suppliers and prioritise stones from clear trade. For each collection, we are happy to discuss the origin and type of the stones.

• Less Waste: Metal filings, scrap and offcuts are recovered and reused instead of scrapped in our workshop. With efficient planning and good casting, there is also some waste reduction at every stage.

• Fair Work: Our artisans are paid fairly and work in a safe and respectful environment. We feel the first ingredient of a good piece of jewelry is well-treated people.

If you want to create an environmentally friendly range, please consult us early. The faster we understand your objectives, the more we can plan this together.`
      },
      {
        title: "Quality, Hallmarking and Proof",
        description: `Trust is earned and not given. It's for this reason that quality control is part of our production process.

All the silver jewelry we use is 925 hallmark that states it is sterling silver, which is 92.5% pure. Hallmarking helps to build consumer confidence in the products they purchase.

There are multiple quality checks, not just at the end. We check castings, stone setting, polishing, plating and final assembly individually, and problems can be spotted at an early stage. We have also received recognised accreditation such as Sedex SMETA and EPCH registration.

Photos and videos of completed orders are sent before any order is sent out of our workshop. You can view exactly what you are getting, confirm that it is the same as your sample and raise any concerns before sending the sample away.

When it comes to paperwork, it's only what you have or need for your market. If a specific document is required, please inform us beforehand, and we will be frank as to our ability to provide it.

If any defect is detected when they are received, please notify us with clear photos. We will attend to the problem promptly and provide a replacement for faulty products within our policy. We ensure your satisfaction is our top priority.`
      },
      {
        title: "Wholesale Jewelry Supplier",
        description: `We are a wholesale jewelry supplier India retailers rely on, which makes it easier to carry beautiful and good-quality jewelry. Our wholesale programme is for those who are running a single boutique as well as for those who are expanding their chain. We are also a trusted source for silver jewelry wholesale in India, with competitive pricing and a variety of styles.

• MOQ: We like to have a reasonable minimum order quantity, which is kept at a sensible limit for small and growing businesses. Depending on design and technique, they will be different; please call us with your needs, and we will let you know the exact amount.
• Ready designs and made-to-order: Choose from our existing catalogue for quick turnaround, or order made-to-order pieces designed around your brand and customers.
• Sample Policy: Buyers are encouraged to check quality prior to bulk orders. Sample terms will vary according to the design and will be clearly explained in your quote.
• Repeat orders: Bestsellers can easily be reordered. The approved specifications are stored and maintained and are consistent from order to order.
• Payment terms: Payment terms are flexible and agreed in writing and are displayed in your quote, so there are no surprises!

Our team normally responds within 2 hours, and quotes are generally provided within 24 working hours. Call us now and talk about your wholesale needs.`
      },
      {
        title: "Jewelry Manufacturer and Exporter",
        description: `The process of dealing with an overseas supplier should be easy. As a well-experienced jewelry manufacturer and exporter in India, we take care of the entire export process for you. We are also a trusted silver jewelry exporter India partner for importers, retailers and brands.

We have a transparent export process:

• Enquiry: You tell us what you need, your design or what you want to buy.
• Quotation: Price, times and conditions are provided within 24 business days.
• Sample/approval: To approve a sample or confirm your choice.
• Order confirmation: We send the order confirmation in writing and specify the order and payment conditions.
• Production and inspection: We produce your order and send photos and videos for your approval.
• Packing: We pack your goods and arrange documents for your export destination.
• Dispatch and tracking: Ships via trusted dispatchers/freight partners and provide tracking information.

Fine jewelry is all about safe packing. Each piece is cleaned, wrapped in protective material and then placed in sturdy outer cartons to ensure that stones, plating and finish don't get damaged.

We export to buyers from over 40 countries, such as the United Kingdom, United Arab Emirates, Australia and New Zealand. We're here to serve you, wherever your business is located.`
      },
      {
        title: "Why Choose Puramente Jewel?",
        description: `Here is what you can expect when you partner with us:

• Full service: Design, sampling, production, packing and export all in one.
• Craftsmanship: All the items are handmade by craftsmen from Jaipur who are skilled in their craft.
• Ordering options: Ready-made designs, made-to-order items or custom-made collections.
• Transparency: Honest quotes, timelines and photos and videos before shipping.
• Responsible approach: Fair work, less waste, careful sourcing – in everything we do.
• Long-term partnership: We work together with your brand and consider each order as the beginning of our partnership for life.`
      },
      {
        title: "Frequently Asked Questions",
        description: `1. Who is the best silver jewelry manufacturer in Jaipur for small brands?
Puramente Jewel specialises in small and growing brands. Practical order sizes, quick communication and design support so that you can start without heavy investments.

2. What is the minimum order quantity?
The MOQ is dependent on the design and production method. Please tell us what you need, and we will make sure to double-check the quantity in your quote.

3. Can you make my design?
Yes. Send a sketch, photo, CAD or even a rough idea. We will create a sample to ensure that you approve it before bulk production.

4. What is the difference between OEM and ODM?
With OEM, you provide the design, and we manufacture it. ODM is a service in which we design and produce the product for you.

5. Is the jewelry 925 sterling silver?
Yes. All our silver jewelry is produced from sterling silver (925) and is hallmarked for purity.

6. What is the difference between gold vermeil and gold plated?
Gold vermeil is actually thicker than standard gold plating, which is typically thinner and may be applied to base metals. So, the vermeil tends to last longer.

7. Do you use recycled silver?
On request, we can supply recycled silver. If you're looking for a percentage, just tell us, and we will verify whether that is possible.

8. How long does production take?
The timelines will vary based on the complexity of the designs and the number of designs. Before ordering, we confirm the schedule from your quotation.

9. Do you ship internationally?
Yes. We have a secure packing and tracking system and ship to over 40 countries.

10. How can I order without visiting India?
Everything can be done online. We share designs, photos and videos, and manage samples, payment, packing and shipping remotely.

11. Can I get packaging with my own branding?
Yes. We can provide pouches, boxes and tags that have your logo and/or your brand colours.

12. What kind of jewelry do you make?
Necklaces, rings, earrings, and bracelets are made out of sterling silver, gemstones, and gold vermeil.`
      },
      {
        title: "Contact",
        description: `Each great jewelry brand begins with one good conversation. Share with us your collection, your market and your timeline, and our folks will lead you from beginning to end, from sketch to shipment. Get your quote now and feel the attention that is put into every Puramente piece.

Email: info@puramentejewel.com
WhatsApp / Call: +91 97991 68300 | +91 9314 346 148
Address: 83/B-1, Ground Floor, Chetak Marg, Sector-8, Sanganer, Pratap Nagar, Jaipur, Rajasthan 302033`
      }
    ]
  };

  return (
    <section className="w-full py-12 md:py-16 bg-white font-mona" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Section */}
        <div className={`mb-8 md:mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h2 className="font-playfair justify-center  text-center items-center text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 md:mb-6 leading-tight">
           925 Sterling Silver Jewelry  Manufacturer in <br></br> India for Brands Worldwide  <span className="block italic text-[#0082A4] font-medium">Retailers & Brands</span>
           
          </h2>
          
          <p className="text-base md:text-lg font-normal text-gray-700 leading-relaxed max-w-7xl mb-8">
            {seoContent.intro}
          </p>
          {/* <p className="text-base md:text-lg font-normal text-gray-700 leading-relaxed max-w-7xl mb-8">
            {seoContent.intro}
          </p> */}

          {/* Read More Button */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`inline-flex items-center gap-2 text-[#0082A4] font-bold text-base md:text-lg hover:text-[#006a85] transition-all duration-300 group`}
          >
            {isExpanded ? "Show Less" : "Read More"}
            <ChevronDown 
              size={20} 
              className={`transition-transform duration-500 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
            />
          </button>
        </div>

        {/* Expanded Content - Simple Clean Design */}
        <div 
          className={`overflow-hidden transition-all duration-700 ease-out
            ${isExpanded ? "max-h-[15000px] opacity-100" : "max-h-0 opacity-0"}
          `}
        >
          <div className="space-y-10 md:space-y-12">
            {seoContent.sections.map((section, index) => (
              <div 
                key={index}
                className="opacity-0 animate-fadeInUp"
                style={{
                  animation: `fadeInUp 0.7s ease-out forwards`,
                  animationDelay: `${index * 0.08}s`
                }}
              >
                {/* Section Heading */}
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">
                  {section.title}
                </h3>
                
                {/* Section Description */}
                <p className="text-base md:text-lg font-normal text-gray-700 leading-relaxed whitespace-pre-line">
                  {section.description}
                </p>

                {/* Subtle divider between sections (except last) */}
                {index < seoContent.sections.length - 1 && (
                  <div className="mt-8 md:mt-10 border-t border-gray-100"></div>
                )}
              </div>
            ))}

            {/* CTA Section */}
            <div className="mt-10 md:mt-12 pt-8 md:pt-10 border-t border-gray-100 flex flex-col sm:flex-row gap-4 justify-start">
              <a 
                href="/custom"
                className="inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-3.5 bg-[#0082A4] text-white font-bold text-base md:text-lg rounded-lg hover:bg-[#006a85] transition-all duration-300 hover:shadow-lg"
              >
                Design Your Jewelry
              </a>
              <a 
                href="/contact"
                className="inline-flex items-center justify-center px-8 md:px-10 py-3 md:py-3.5 border-2 border-[#0082A4] text-[#0082A4] font-bold text-base md:text-lg rounded-lg hover:bg-[#E2FCFF] transition-all duration-300"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
