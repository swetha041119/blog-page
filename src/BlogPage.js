import React, { useState } from "react";
import "./BlogPage.css";

const BlogPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    
    {
      question: "Q: Is it free to post on Tichi?",
      answer:
        "Yes. Posting is free. Clients pay a small fee to unlock your contact.",
    },
    {
      question: "Q: Do I have to share my number? ",
      answer:
        "No. It stays hidden unless someone unlocks it.",
    },
    {
        question: "Q: Why would someone pay to contact me?",
        answer:
          " Because they’re serious — and it helps you avoid time-wasters.",
      },
      {
        question: "Q: What if I don’t want to respond after unlock? ",
        answer:
          " You’re not obligated to but Tichi encourages meaningful, respectful communication. ",
      },
      {
        question: "Q: What kind of services can I post? ",
        answer:
          "Anything real and useful like tutoring, rentals, food delivery, digital gigs, event help, etc.",
      },
  ];

  return (
    <div className="blog-container">
      <h1 className="blog-title">Tichi: The Smartest Way to Offer and Find Everyday Services</h1>
      <p className="blog-intro">
      Tichi connects service providers with people who need them 
securely and simply. Post your service, stay private, and let the right 
opportunities unlock your contact.
      </p>

      <h2 className="blog-subheading">Introduction</h2>
      <p>
      Need to offer a service? but don’t want to post in 10 groups or get 
spam calls? <br />
Or maybe you’re looking for someone to help? but you're tired of 
asking around? <br /><br />
Tichi makes both easy. <br /><br />
Whether you’re a student offering tutoring, a freelancer doing logos, or 
someone renting a PG bed — Tichi (https://tichi.app) helps you post, 
get discovered, and connect only with people who are truly interested.
      </p>

      <h2 className="blog-subheading">What is Tichi? </h2>
      <p>
      Tichi is a mobile-first platform where anyone can post a service, and 
anyone searching can unlock the contact details if they’re serious 
enough to pay a small fee. 
It’s useful for: <br />
* Part-time gigs <br />
* Home services <br />
* Rent/sell offers <br />
* Tutoring, notes, or content help <br />
* Event help, small businesses, and more <br />
No spam. No crowd. Just clean, local, purposeful connections. 
      </p>

      <h2 className="blog-subheading">How Tichi works? </h2>
      <p>
      1. Post a Service <br />
List what you offer — describe it briefly, add a price or image, and 
publish. <br />
Examples: <br />
• “PG Bed Available – ₹6,000/month” <br />
• “Design Posters for Events – ₹200/poster” <br />
• “Math Tutoring for Class 12 – ₹500/hour” <br /><br />
2. Stay Private <br />
Your phone number and contact info are hidden by default. No one can 
message you directly. <br /><br />
3. Only Interested People Unlock You <br />
When someone wants to contact you, they pay ₹5–₹20 to unlock your 
details. That means you only hear from people who are serious. <br /><br />
4. Keep Track of Every Contact <br />
Tichi shows you who unlocked your info, when they did, and what post 
they viewed.<br />
      </p>
      <h2 className="blog-subheading">Why Tichi is different? </h2>
      <p>
      What Others Do: <br />
• Share public numbers leading to spam <br />
• Post randomly in multiple groups <br />
• Unclear interest or intent from contacts <br />
• Hard to track responses <br /><br />
What Tichi Does: <br />
• Keeps your number private <br />
• Provides organized, searchable listings <br />
• Only serious people unlock your info <br />
• Lets you view unlock history anytime <br />
      </p>
      <h2 className="blog-subheading">Real-Life use cases </h2>
      <p>
      • Need to rent out a spare bed? Post it on Tichi. Someone nearby who’s 
looking can unlock your contact and call you. <br /><br />
• Offer online tutoring? Let students find your listing and message only if 
they’re ready to study. <br /><br />
• A side hustle like designing logos or thumbnails? Post it once. No more 
pitching in multiple groups. <br /><br />
• You know someone who cooks or cleans part-time? Help them list on 
Tichi and get local clients.<br /><br />
      </p>
      <h2 className="blog-subheading">Who should use Tichi? </h2>
      <p>
      • Students with useful skills or items to offer <br />
• Freelancers building their client base <br />
• Locals renting out rooms, beds, or equipment <br />
• Households hiring help <br />
• Event managers, cafe owners, tutors — anyone who needs or offers 
something <br />
      </p>

      {/* FAQ Section */}
      <h2 className="faq-heading">Frequently Asked Questions</h2>
      <div className="faq">
        {faqs.map((faq, index) => (
          <div className="faq-item" key={index}>
            <h3
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className="faq-toggle">{openIndex === index ? "-" : "+"}</span>
            </h3>
            {openIndex === index && <p className="faq-answer">{faq.answer}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;
