export type SeedPost = {
  key: string;
  language: "en" | "ar";
  slug: string;
  title: string;
  excerpt: string;
  seoTitle?: string;
  seoDescription?: string;
  categories: string[];
  body: string;
};

/**
 * English launch articles. Every claim about Wazely matches what the product
 * pages say; there are no customer stories, statistics or testimonials.
 */
export const englishPosts: SeedPost[] = [
  {
    key: "buyers-guide",
    language: "en",
    slug: "whatsapp-crm-for-gcc-businesses-buyers-guide",
    title: "WhatsApp CRM for GCC Businesses: What to Look for Before You Choose",
    excerpt:
      "In the GCC, customers message businesses on WhatsApp first. Here is a practical checklist for choosing a WhatsApp CRM your whole team can use.",
    seoTitle: "WhatsApp CRM for GCC Businesses: A Buyer's Checklist",
    seoDescription:
      "A practical checklist for choosing a WhatsApp CRM in Qatar, Saudi Arabia, the UAE and the GCC: shared inbox, templates, campaigns, automation, permissions and pricing.",
    categories: ["WhatsApp CRM", "Buying guide"],
    body: `In Qatar, Saudi Arabia, the UAE and the wider GCC, many customers prefer to message a business on WhatsApp rather than call or send an email. That is convenient for customers, but it creates a problem for teams: conversations end up scattered across personal phones, nobody knows who replied to whom, and follow-ups depend on someone's memory.

A WhatsApp CRM fixes that by putting every conversation, contact and follow-up in one shared workspace. Not every tool is the same, though. Use this checklist when you compare options.

## 1. A shared inbox, not just a chat window

The core of a WhatsApp CRM is a **shared inbox**. Look for the basics that let a team work together without stepping on each other:

- Assigning a conversation to a specific agent
- Tags and internal notes on each conversation
- Customer context (name, history, source) visible next to the chat
- Support for rich WhatsApp messages such as buttons and media

If two agents can reply to the same customer without knowing it, the tool is not solving the real problem.

## 2. Contacts you can organise and segment

A list of phone numbers is not a CRM. You want to add contacts manually or import them from a CSV file, store extra details in custom fields, label them with tags, and turn those labels into **reusable segments**. Segments are what make later campaigns relevant instead of generic.

## 3. Message templates and campaigns

WhatsApp requires businesses to use pre-approved **message templates** when they start a conversation. A good CRM keeps those templates in one library, shows their review status, and lets you send them as broadcast campaigns to a segment. Check that you can see what happened afterwards: sent, delivered, read and failed.

## 4. Automation you can build without code

Repeated questions such as opening hours, prices or booking requests do not need a human every time. Look for a **visual automation builder** where you connect triggers, conditions, messages, buttons and wait steps on a canvas. If a non-technical team member can read and change a workflow, it will actually get maintained.

## 5. Roles and permissions

As the team grows, not everyone should see everything. Make sure you can organise agents into teams, give them roles, and control what each person can view, create or change.

## 6. Integrations that match how you sell

Think about where your customers and orders come from. Useful options include ecommerce stores, Google Sheets, payment gateways, appointment booking, and lead forms from Facebook and Instagram ads. An API and webhooks matter if your developers need to connect other systems.

## 7. Clear pricing in your currency

Ask what is included at each tier: number of agents, conversations per month, chatbot flows and integrations. Prices in your own currency make budgeting easier. Wazely CRM, for example, is priced in QAR per month, starting at QAR 189 for the Startup plan, with Medium at QAR 369 and Premium at QAR 899.

## A simple way to decide

Write down your three busiest customer questions and the three tasks your team forgets most often. Then check whether each tool handles those specific cases in its inbox, templates and automation. A short trial with your real conversations will tell you more than any feature list.

If you would like to see how Wazely CRM handles these points, read the [Wazely CRM overview](/crm), compare the [plans](/pricing), or [talk to our team](/contact).`,
  },
  {
    key: "broadcast",
    language: "en",
    slug: "whatsapp-broadcast-campaigns-without-spamming",
    title: "WhatsApp Broadcast Campaigns: Reach Customers Without Spamming Them",
    excerpt:
      "Broadcasts work when they are relevant, approved and measured. A step-by-step approach to planning WhatsApp campaigns your customers will welcome.",
    seoTitle: "WhatsApp Broadcast Campaigns: A Practical Guide",
    seoDescription:
      "How to plan WhatsApp broadcast campaigns: choose a segment, use an approved template, send at the right time and track sent, delivered, read and failed messages.",
    categories: ["WhatsApp CRM", "Campaigns"],
    body: `WhatsApp is a personal space. A customer's phone shows your message next to messages from family and friends, so a broadcast that feels irrelevant gets ignored quickly, or worse, blocked. The goal of a good campaign is the opposite: a message the customer is glad to receive.

Here is a practical way to plan one.

## Start with a reason to message

Before writing anything, finish this sentence: "I am messaging these customers because ___." Good reasons are specific and useful to the customer, for example:

- A booking or appointment reminder
- An order or delivery update
- A new product or service that matches what they bought before
- A time-limited offer for a clearly defined group

If you cannot complete the sentence without using the word "everyone", the audience is too broad.

## Choose a segment, not your whole list

Sending the same message to every contact is the quickest way to lose people. Instead, build **segments** from information you already store: tags, custom fields, the channel a contact came from, or past activity. A smaller, relevant audience nearly always beats a large, untargeted one.

## Use an approved template

When a business starts the conversation on WhatsApp, it must use a message template that has been reviewed and approved by Meta. Plan for this: write the template early, keep it clear and honest, and avoid misleading wording. In Wazely CRM, templates live in a shared library where you can see their review and sync status, and you can reuse the same template across campaigns and automation.

## Write like a person

- Put the most important information in the first line.
- Address the customer by name when you have it.
- Say what you want them to do, and make it a single action.
- Add buttons for common replies so answering takes one tap.

## Choose the timing

Think about when your customers can actually act on the message. A reminder is most useful shortly before the appointment; an offer is better during normal waking hours than late at night. Consider local habits and working weeks in your market.

## Measure what happened

After you send, check the results rather than assuming success. In Wazely CRM you can follow **sent, delivered, read and failed** activity for each campaign in the same workspace. Look for patterns:

- Many failures can point to outdated phone numbers.
- Low read rates may mean the timing or the first line needs work.
- Replies are a signal to make sure someone is ready in the shared inbox.

## Be ready for the replies

A campaign starts a conversation, it does not end one. Make sure agents are assigned to answer, and consider an automation that handles the most common questions so customers are never left waiting.

## A short checklist

1. One clear reason for the message
2. A focused segment
3. An approved template
4. A single call to action
5. Sensible timing
6. Someone ready to reply
7. A review of delivery and read activity afterwards

Want to see how this works in practice? Explore [Wazely CRM](/crm) or check the [Knowledge Base](/knowledge-base) for setup guides.`,
  },
  {
    key: "quotation-to-payment",
    language: "en",
    slug: "quotation-to-payment-sales-workflow-erp",
    title: "From Quotation to Payment: A Clean Sales Workflow for Growing Businesses",
    excerpt:
      "Quotes, invoices and payments should follow each other without retyping. See how a connected ERP keeps every sales document and balance in one trail.",
    seoTitle: "Quotation to Invoice to Payment: A Clean Sales Workflow",
    seoDescription:
      "Learn how to run a clear sales workflow from quotation to invoice to customer payment, and how an ERP keeps statuses, balances and reports consistent.",
    categories: ["ERP", "Sales"],
    body: `For many growing businesses, the sales process lives in several places at once: a quote in a document, an invoice in a spreadsheet, and payments confirmed in a chat. Each hand-off is a chance for a mistake, and at month end someone has to rebuild the story from scratch.

A connected ERP replaces that with one trail from the first quotation to the final payment.

## Step 1: Create the quotation

A quotation records what you are offering, to whom, and at what price. Good practice:

- Pick the customer from your customer list so the details are always the same.
- Add items from your product and service catalog, which holds the SKU, price, category and unit.
- Keep a visible **status** so you can see which quotes are waiting for an answer.

## Step 2: Turn the accepted quote into an invoice

When the customer says yes, the invoice should come from the quotation, not be typed again. Reusing the same lines means the quantities, prices and tax you agreed are the ones that appear on the invoice. Searching, filtering and importing tools help once you have many documents.

## Step 3: Record the payment against the invoice

Payments are where many small businesses lose track. In a clean workflow you:

1. Select the customer and load their **outstanding invoices**.
2. Allocate the amount received across the invoices it pays.
3. Record which bank account received the money.
4. Keep any unused amount as a **deposit** to apply later.

This makes it obvious which invoices are fully paid, partly paid or still open.

## Step 4: Watch what is overdue

An invoice that is not paid on time needs a follow-up. Aging reports group unpaid invoices by how late they are, so your team knows whom to contact first. The same idea applies on the purchasing side: vendor bills move from draft to posted to paid, with partial and overdue states clearly shown.

## Step 5: Review the numbers

Once every document is connected, reports stop being a monthly project. You can review invoice and bill aging, tax summaries, and customer and vendor balances whenever you need them. For companies on higher plans, double-entry accounting, a chart of accounts, and reports such as the Profit and Loss, Balance Sheet and Trial Balance are available too.

## What to look for in an ERP

- Documents that flow into each other instead of being re-entered
- A single catalog shared by quotations, invoices and purchases
- Clear statuses and balances for customers and vendors
- Multi-currency support if you trade across borders
- Role permissions, so each person sees only what they need

Wazely ERP is built around exactly this flow, with plans from Starter at QAR 299 per month to Business at QAR 599 and Enterprise at QAR 999. Take a look at [Wazely ERP](/erp), compare [pricing](/pricing), or [ask us a question](/contact).`,
  },
  {
    key: "crm-vs-erp",
    language: "en",
    slug: "crm-vs-erp-which-does-your-business-need-first",
    title: "CRM vs ERP: Which Does a Growing Business Need First?",
    excerpt:
      "CRM manages customer relationships; ERP manages operations and finance. Here is how to tell which one will help your business most right now.",
    seoTitle: "CRM vs ERP: Which Should a Growing Business Start With?",
    seoDescription:
      "CRM or ERP first? Learn the difference, the signs that point to each, and how the two work together as your business grows.",
    categories: ["CRM", "ERP"],
    body: `"Do we need a CRM or an ERP?" is one of the most common questions from growing businesses. The honest answer is that they solve different problems, and many companies end up using both. The useful question is which problem is hurting you more today.

## What a CRM does

A **CRM** (customer relationship management) system organises everything about your customers and your conversations with them:

- Contacts and their history
- Conversations across channels such as WhatsApp
- Campaigns and follow-ups
- Automation for repeated questions
- Team assignment, so nothing is left unanswered

Its job is to help you win and keep customers.

## What an ERP does

An **ERP** (enterprise resource planning) system organises the operations and money side of the business:

- Quotations, sales invoices and purchase bills
- Customer receipts and vendor payments
- Products, services and stock
- Accounting and financial reports

Its job is to help you run the business accurately and see where you stand.

## Signs you should start with a CRM

- Customers message you on WhatsApp or social media and replies get lost or delayed
- Different team members answer the same customer without knowing what was said
- You have a contact list but no easy way to send relevant follow-ups
- You answer the same questions every day

## Signs you should start with an ERP

- Quotes and invoices are created by hand or in spreadsheets
- You are not sure who has paid and who has not
- Month-end reporting takes days of manual work
- Stock levels or vendor bills are hard to track

## Many businesses need both

The two sides meet constantly. A customer conversation leads to a quotation; the quotation becomes an invoice; the payment closes the loop. Keeping the tools separate means copying details between them. That is why Wazely builds focused products that are designed to work as a connected set: [Wazely CRM](/crm) for customer work and [Wazely ERP](/erp) for operations and finance.

## A practical way to choose

1. List your three biggest daily frustrations.
2. Mark each as a customer-conversation problem or an operations-and-money problem.
3. Start with the side that has more marks, then add the other when you are ready.

You do not have to adopt everything at once. Both products are sold as monthly plans, so you can start small and grow into more capacity.

If you are unsure where to begin, [talk to our team](/contact). Describe your day-to-day process and we will suggest a sensible starting point.`,
  },
];
