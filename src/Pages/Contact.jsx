
import { Mail, MessageCircle, MapPin } from "lucide-react";

function Contact() {
  return (
    <main className="min-h-screen bg-white px-5 py-16 text-gray-900 dark:bg-gray-950 dark:text-white">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#c17b60]">
            Contact Us
          </span>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Get in Touch
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-600 dark:text-gray-400">
            Have a question or need help? Fill out the form below
            and we'll get back to you.
          </p>
        </div>

        {/* Contact Info */}
        <div className="mb-10 grid gap-5 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-800">
            <Mail className="mb-3 text-[#c17b60]" size={25} />
            <h3 className="font-semibold">Email Support</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Contact us for assistance.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-800">
            <MessageCircle className="mb-3 text-[#c17b60]" size={25} />
            <h3 className="font-semibold">General Enquiries</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Share your questions or feedback.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 p-5 dark:border-gray-800">
            <MapPin className="mb-3 text-[#c17b60]" size={25} />
            <h3 className="font-semibold">GTStore</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Your digital products destination.
            </p>
          </div>
        </div>

        {/* Google Form */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="border-b border-gray-200 p-6 dark:border-gray-800">
            <h2 className="text-xl font-bold">Send Us a Message</h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Complete the form and submit your enquiry.
            </p>
          </div>

          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSf7lPvjR8ZkGwb9wQ7KatyDZumE8Xkc-8rXn8UZDuFR7L1vZw/viewform?usp=publish-editor"
            title="GTStore Contact Form"
            width="100%"
            height="850"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            className="w-full bg-white"
          >
            Loading…
          </iframe>
        </div>

      </div>
    </main>
  );
}

export default Contact;
