// seed.js – run once: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Lawyer = require('./models/Lawyer');
const Review = require('./models/Review');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/legal_services';

const lawyers = [
  {
    name: 'Adv. A. Kumar',
    slug: 'adv-a-kumar',
    title: 'Senior Advocate',
    specialization: 'Property & Real-Estate Law',
    location: 'Bangalore',
    experience: 12,
    bio: 'Senior advocate with 12+ years of focused experience in property transactions, title verification, and real-estate documentation. Assisted 300+ buyers across Bangalore.',
    rating: 4.9,
    reviewCount: 87,
    price: 4999,
    badges: ['300+ Buyers', '12 Years', 'Top Rated'],
    packages: [
      {
        name: 'Complete Buyer Assist Package',
        description: 'Full legal support from title search to registration',
        price: 14999,
        features: ['Title search report', 'Document scrutiny', 'Govt approval check', 'Sale agreement drafting', 'Sale deed drafting', 'Sub-Registrar assistance']
      },
      {
        name: 'Due Diligence Package',
        description: 'Focused verification before token or advance',
        price: 7999,
        features: ['Title search report', 'Document scrutiny', 'Govt approval check', 'Detailed risk report']
      },
      {
        name: 'Early Legal Assist Plan',
        description: 'Consultation for shortlisting stage',
        price: 1999,
        features: ['30-min advocate consultation', 'Vastu/layout checks', 'Basic property valuation guidance', 'Loan/bank related queries']
      },
      {
        name: 'Custom Legal Opinion',
        description: 'Written opinion on specific property',
        price: 4999,
        features: ['Written legal opinion', 'Risk explanation', 'Follow-up call for clarifications']
      }
    ]
  },
  {
    name: 'Adv. Priya Sharma',
    slug: 'adv-priya-sharma',
    title: 'Property Law Specialist',
    specialization: 'Residential & Commercial Property',
    location: 'Bangalore',
    experience: 8,
    bio: 'Expert in residential and commercial property transactions across Bangalore. Specializes in RERA compliance, NRI transactions, and builder-buyer disputes.',
    rating: 4.7,
    reviewCount: 54,
    price: 3999,
    badges: ['RERA Expert', '8 Years', 'NRI Specialist'],
    packages: [
      {
        name: 'Complete Buyer Assist Package',
        description: 'Full legal support from title search to registration',
        price: 12999,
        features: ['Title search report', 'RERA compliance check', 'Document scrutiny', 'Sale agreement drafting', 'Registration support']
      },
      {
        name: 'Due Diligence Package',
        description: 'Focused verification before token or advance',
        price: 6999,
        features: ['Title search', 'RERA verification', 'Document scrutiny', 'Risk assessment']
      },
      {
        name: 'Early Legal Assist Plan',
        description: 'Initial consultation and guidance',
        price: 1499,
        features: ['45-min consultation', 'Property shortlisting guidance', 'Loan query support']
      }
    ]
  },
  {
    name: 'Adv. Rajesh Menon',
    slug: 'adv-rajesh-menon',
    title: 'Real Estate Law Consultant',
    specialization: 'Title Search & Documentation',
    location: 'Hyderabad',
    experience: 15,
    bio: 'Hyderabad-based property law expert with 15 years in title search, EC verification, and sale deed drafting. Handled 500+ property transactions.',
    rating: 4.8,
    reviewCount: 112,
    price: 5999,
    badges: ['500+ Cases', '15 Years', 'Title Expert'],
    packages: [
      {
        name: 'Complete Buyer Assist Package',
        description: 'End-to-end property legal services',
        price: 16999,
        features: ['Comprehensive title search', 'EC and document scrutiny', 'Sale agreement and deed drafting', 'SRO assistance', 'Post-registration guidance']
      },
      {
        name: 'Due Diligence Package',
        description: 'Thorough pre-purchase verification',
        price: 8999,
        features: ['Title search', 'EC verification', 'Document scrutiny', 'Detailed written report']
      }
    ]
  }
];

const reviews = [
  { lawyerSlug: 'adv-a-kumar', userName: 'Vikram S.', rating: 5, comment: 'Excellent service! Kumar sir handled our flat purchase end-to-end. Found a critical encumbrance issue that saved us from a bad deal.', package: 'Complete Buyer Assist Package', verified: true },
  { lawyerSlug: 'adv-a-kumar', userName: 'Meena R.', rating: 5, comment: 'Very professional and responsive. The title search report was thorough and explained in simple terms.', package: 'Due Diligence Package', verified: true },
  { lawyerSlug: 'adv-a-kumar', userName: 'Suresh K.', rating: 4, comment: 'Good consultation. Helped us understand the legal status of the property before making payment.', package: 'Early Legal Assist Plan', verified: true },
  { lawyerSlug: 'adv-priya-sharma', userName: 'Anita M.', rating: 5, comment: 'Priya mam is extremely knowledgeable. Her RERA expertise helped us get the builder to fix several agreement clauses.', package: 'Complete Buyer Assist Package', verified: true },
  { lawyerSlug: 'adv-priya-sharma', userName: 'Karthik B.', rating: 4, comment: 'Smooth experience. Would recommend for NRI buyers especially.', package: 'Due Diligence Package', verified: false },
  { lawyerSlug: 'adv-rajesh-menon', userName: 'Padma V.', rating: 5, comment: 'Best property lawyer in Hyderabad. Super detailed EC analysis and very patient with explanations.', package: 'Complete Buyer Assist Package', verified: true },
  { lawyerSlug: 'adv-rajesh-menon', userName: 'Ravi T.', rating: 5, comment: 'Handled a complex resale property with multiple previous owners flawlessly.', package: 'Due Diligence Package', verified: true },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Lawyer.deleteMany({});
    await Review.deleteMany({});
    console.log('Cleared existing data');

    const savedLawyers = await Lawyer.insertMany(lawyers);
    console.log(`Seeded ${savedLawyers.length} lawyers`);

    const lawyerMap = {};
    savedLawyers.forEach(l => { lawyerMap[l.slug] = l._id; });

    const reviewDocs = reviews.map(r => ({
      lawyer: lawyerMap[r.lawyerSlug],
      userName: r.userName,
      rating: r.rating,
      comment: r.comment,
      package: r.package,
      verified: r.verified
    }));

    await Review.insertMany(reviewDocs);
    console.log(`Seeded ${reviewDocs.length} reviews`);

    // Update ratings
    for (const l of savedLawyers) {
      const lReviews = await Review.find({ lawyer: l._id });
      if (lReviews.length) {
        const avg = lReviews.reduce((s, r) => s + r.rating, 0) / lReviews.length;
        await Lawyer.findByIdAndUpdate(l._id, { rating: Math.round(avg * 10) / 10, reviewCount: lReviews.length });
      }
    }
    console.log('Updated lawyer ratings');
    console.log('✅ Seed complete');
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    mongoose.disconnect();
  }
}

seed();
