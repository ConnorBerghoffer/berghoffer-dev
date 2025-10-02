/**
 * Dynamic content management system
 * Centralized content that can be displayed across multiple components
 */

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  tags: string[];
  category: 'news' | 'case-study' | 'tutorial' | 'insights';
  featured: boolean;
  image: {
    src: string;
    alt: string;
  };
  slug: string;
  readTime: number; // in minutes
}

export interface WorkProject {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  client?: string;
  year: number;
  technologies: string[];
  results: string[];
  images: {
    thumbnail: string;
    gallery: string[];
  };
  slug: string;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  pricing?: {
    starting: number;
    currency: string;
  };
  category: 'development' | 'design' | 'consulting' | 'maintenance';
}

// Blog posts and news articles
export const blogPosts: BlogPost[] = [
  {
    id: 'propel-music-case-study',
    title:
      "Building Propel Music: From Idea to New Zealand's Premier Electronic Music Platform",
    excerpt:
      "How I built Propel Music from the ground up, creating New Zealand's leading electronic music event management and booking platform.",
    content: `
      <h2>The Problem</h2>
      <p>As someone deeply involved in New Zealand's electronic music scene, I saw firsthand the challenges event organizers and artists faced. Booking systems were fragmented, payment processing was complicated, and there was no centralized platform for the electronic music community to connect and grow.</p>
      
      <h2>My Approach</h2>
      <p>I started by immersing myself in the community, understanding the pain points from both sides:</p>
      <ul>
        <li>Event organizers needed better booking and payment systems</li>
        <li>Artists wanted easier ways to showcase their work and get bookings</li>
        <li>Venues needed streamlined event management tools</li>
        <li>The community needed a central hub for discovering events and artists</li>
      </ul>
      
      <h2>The Solution</h2>
      <p>I built Propel Music as a comprehensive platform using modern web technologies:</p>
      <ul>
        <li><strong>Event Management:</strong> Complete booking and scheduling system</li>
        <li><strong>Artist Profiles:</strong> Professional portfolios for DJs and producers</li>
        <li><strong>Payment Processing:</strong> Integrated payment system for bookings</li>
        <li><strong>Community Features:</strong> Social elements to connect the scene</li>
        <li><strong>Mobile-First Design:</strong> Optimized for the mobile-heavy music community</li>
      </ul>
      
      <h2>Technical Implementation</h2>
      <p>Built with TypeScript and modern web technologies, focusing on:</p>
      <ul>
        <li>Real-time booking and scheduling</li>
        <li>Secure payment processing</li>
        <li>Responsive design for all devices</li>
        <li>Performance optimization for music-heavy content</li>
        <li>Scalable architecture for growing user base</li>
      </ul>
      
      <h2>Key Learnings</h2>
      <p>Building Propel Music taught me that successful platforms require deep understanding of the community they serve. Technical excellence is important, but user experience and community engagement are what drive adoption and growth.</p>
      
      <p>The project also reinforced the importance of starting with a clear problem and validating solutions with real users before building complex features.</p>
    `,
    publishedAt: '2024-12-15',
    author: 'Connor Berghoffer',
    tags: ['startup', 'music-tech', 'platform', 'case-study'],
    category: 'case-study',
    featured: true,
    image: {
      src: '/images/news-1.jpg',
      alt: 'Propel Music platform interface',
    },
    slug: 'propel-music-case-study',
    readTime: 6,
  },
  {
    id: 'surething-case-study',
    title:
      'Building SureThing: Solving Legal Agreement Documentation with Technology',
    excerpt:
      'How I co-founded SureThing, a legal tech solution that simplifies documenting informal agreements for businesses and individuals.',
    content: `
      <h2>The Problem</h2>
      <p>As a co-founder, I identified a critical gap in the legal tech space. Most businesses and individuals struggle with documenting informal agreements - from handshake deals to partnership arrangements. Traditional legal documentation is expensive, time-consuming, and often overkill for simple agreements.</p>
      
      <h2>My Role</h2>
      <p>As co-founder, lead developer, and design expert, I was responsible for:</p>
      <ul>
        <li>Technical architecture and full-stack development</li>
        <li>UI/UX design and user experience optimization</li>
        <li>Product strategy and feature prioritization</li>
        <li>Social media management and brand development</li>
        <li>User research and feedback integration</li>
      </ul>
      
      <h2>The Solution</h2>
      <p>SureThing was built as a user-friendly platform that makes legal documentation accessible:</p>
      <ul>
        <li><strong>Simple Interface:</strong> Intuitive design for non-legal users</li>
        <li><strong>Template System:</strong> Pre-built templates for common agreement types</li>
        <li><strong>Digital Signatures:</strong> Secure, legally-binding signature process</li>
        <li><strong>Document Management:</strong> Centralized storage and organization</li>
        <li><strong>Mobile Optimization:</strong> Access agreements anywhere, anytime</li>
      </ul>
      
      <h2>Technical Implementation</h2>
      <p>Built with modern web technologies focusing on:</p>
      <ul>
        <li>Secure document handling and storage</li>
        <li>Digital signature integration</li>
        <li>User-friendly interface design</li>
        <li>Mobile-first responsive design</li>
        <li>Scalable architecture for growing user base</li>
      </ul>
      
      <h2>Key Learnings</h2>
      <p>Building SureThing taught me the importance of understanding complex legal requirements while maintaining simplicity for end users. The project reinforced that successful legal tech solutions require deep understanding of both technical implementation and user needs.</p>
      
      <p>As a co-founder, I learned that technical excellence must be balanced with business strategy, user research, and market validation to create truly valuable solutions.</p>
    `,
    publishedAt: '2024-12-08',
    author: 'Connor Berghoffer',
    tags: ['startup', 'legal-tech', 'co-founder', 'case-study'],
    category: 'case-study',
    featured: true,
    image: {
      src: '/images/news-2.jpg',
      alt: 'SureThing legal tech platform',
    },
    slug: 'surething-case-study',
    readTime: 5,
  },
  {
    id: 'from-music-to-tech',
    title: 'From Music Producer to Tech Founder: My Unconventional Journey',
    excerpt:
      'How my background in electronic music and event management led me to become a tech entrepreneur and product specialist.',
    content: `
      <h2>Starting in the Music Scene</h2>
      <p>My journey into technology started in an unlikely place - New Zealand's electronic music scene. As someone deeply involved in organizing events and managing artists, I saw firsthand the pain points that technology could solve. The booking process was fragmented, payment systems were complicated, and there was no centralized platform for the community to connect.</p>
      
      <h2>The Problem I Couldn't Ignore</h2>
      <p>Working in the music industry, I noticed several recurring issues:</p>
      <ul>
        <li>Event organizers struggled with fragmented booking systems</li>
        <li>Artists had no centralized way to showcase their work</li>
        <li>Payment processing was overly complicated for small events</li>
        <li>The community lacked a central hub for discovery and connection</li>
      </ul>
      
      <h2>Building Propel Music</h2>
      <p>Instead of just complaining about these problems, I decided to solve them. I taught myself web development and built Propel Music - New Zealand's premier electronic music platform. This wasn't just a side project; it was a full business that required:</p>
      <ul>
        <li><strong>Technical Skills:</strong> Full-stack development, database design, payment integration</li>
        <li><strong>Business Strategy:</strong> Understanding market needs, user research, product development</li>
        <li><strong>Community Building:</strong> Creating value for artists, venues, and event-goers</li>
        <li><strong>Design Thinking:</strong> Making complex systems simple and intuitive</li>
      </ul>
      
      <h2>Lessons from Building a Music Platform</h2>
      <p>Building Propel Music taught me that successful technology solutions require:</p>
      <ul>
        <li><strong>Deep Community Understanding:</strong> You can't build for a community you don't understand</li>
        <li><strong>Technical Excellence:</strong> The platform must work flawlessly, especially for time-sensitive events</li>
        <li><strong>User Experience Focus:</strong> Complex backend systems need simple frontend interfaces</li>
        <li><strong>Business Model Clarity:</strong> Technology without a clear value proposition won't succeed</li>
      </ul>
      
      <h2>From Music to Legal Tech</h2>
      <p>After Propel Music, I co-founded SureThing, a legal tech solution for documenting informal agreements. This pivot taught me that the principles of building successful technology products are universal - whether you're serving musicians or legal professionals.</p>
      
      <h2>Why This Background Matters</h2>
      <p>My unconventional path from music to tech gives me unique advantages:</p>
      <ul>
        <li><strong>Community-First Thinking:</strong> I understand that technology serves people, not the other way around</li>
        <li><strong>Cross-Industry Experience:</strong> I've worked in music, legal tech, and various other sectors</li>
        <li><strong>Entrepreneurial Mindset:</strong> I've built companies from the ground up, not just worked for them</li>
        <li><strong>Technical + Business Skills:</strong> I can code, but I also understand business strategy</li>
      </ul>
      
      <h2>Advice for Other Unconventional Paths</h2>
      <p>If you're considering a career change or have an unconventional background:</p>
      <ul>
        <li><strong>Leverage Your Unique Perspective:</strong> Your background gives you insights others don't have</li>
        <li><strong>Learn Continuously:</strong> Technology changes fast, but problem-solving skills are timeless</li>
        <li><strong>Start with Problems:</strong> Don't learn technology for its own sake - learn it to solve real problems</li>
        <li><strong>Build Things:</strong> The best way to learn is by building real projects that matter to you</li>
      </ul>
      
      <p>My journey from music producer to tech founder wasn't planned, but it gave me a unique perspective on how technology can solve real-world problems. Now I help other businesses avoid the mistakes I learned from building my own companies.</p>
    `,
    publishedAt: '2024-12-01',
    author: 'Connor Berghoffer',
    tags: ['entrepreneurship', 'career', 'music-tech', 'startup'],
    category: 'insights',
    featured: true,
    image: {
      src: '/images/news-3.jpg',
      alt: 'From music to tech journey',
    },
    slug: 'from-music-to-tech',
    readTime: 7,
  },
  {
    id: 'moto-hub-case-study',
    title: 'MotoHub: Building Bluetooth Car Diagnostics from Scratch',
    excerpt:
      'How I developed a mobile app connecting phones to cars via Bluetooth for diagnostics, solving a technical documentation gap in the automotive industry.',
    content: `
      <h2>The Challenge</h2>
      <p>Working as a software developer at MotoHub, I was tasked with building a mobile application that could connect phones to cars via Bluetooth for diagnostics. The automotive industry had a significant problem: there was virtually no existing documentation for Bluetooth On-Board Diagnostics (OBD) integration, making this a complex technical challenge.</p>
      
      <h2>Technical Obstacles</h2>
      <p>The project faced several unique challenges:</p>
      <ul>
        <li><strong>No Existing Documentation:</strong> Bluetooth OBD integration was largely undocumented</li>
        <li><strong>Hardware Communication:</strong> Complex protocols for car-to-phone data transfer</li>
        <li><strong>Cross-Platform Compatibility:</strong> Different car models with varying Bluetooth implementations</li>
        <li><strong>Real-Time Data Processing:</strong> Handling continuous diagnostic data streams</li>
        <li><strong>User Interface Design:</strong> Making complex automotive data accessible to everyday users</li>
      </ul>
      
      <h2>My Approach</h2>
      <p>I took a systematic approach to solve these challenges:</p>
      <ul>
        <li><strong>Reverse Engineering:</strong> Analyzed existing automotive systems to understand protocols</li>
        <li><strong>Prototype Development:</strong> Built multiple iterations to test different approaches</li>
        <li><strong>Hardware Testing:</strong> Tested with various car models and Bluetooth configurations</li>
        <li><strong>User Research:</strong> Interviewed mechanics and car owners to understand needs</li>
        <li><strong>Documentation Creation:</strong> Created comprehensive documentation for future developers</li>
      </ul>
      
      <h2>Technical Implementation</h2>
      <p>Built using Java for Android development, focusing on:</p>
      <ul>
        <li><strong>Bluetooth Integration:</strong> Custom protocols for car communication</li>
        <li><strong>Data Processing:</strong> Real-time analysis of diagnostic information</li>
        <li><strong>User Interface:</strong> Intuitive design for complex automotive data</li>
        <li><strong>Error Handling:</strong> Robust error management for hardware communication</li>
        <li><strong>Performance Optimization:</strong> Efficient data processing for mobile devices</li>
      </ul>
      
      <h2>Key Learnings</h2>
      <p>This project taught me several important lessons:</p>
      <ul>
        <li><strong>Documentation Matters:</strong> I shared the project on GitHub because there was no existing documentation</li>
        <li><strong>Hardware Integration is Complex:</strong> Mobile-to-hardware communication requires deep technical understanding</li>
        <li><strong>User Experience is Critical:</strong> Complex technical systems need simple user interfaces</li>
        <li><strong>Problem-Solving Skills:</strong> Sometimes you have to figure things out from scratch</li>
      </ul>
      
      <h2>Impact and Results</h2>
      <p>The MotoHub project resulted in:</p>
      <ul>
        <li>Successfully connected phones to cars via Bluetooth for diagnostics</li>
        <li>Created documentation that didn't exist before</li>
        <li>Developed user-friendly interface for complex automotive data</li>
        <li>Established foundation for future automotive diagnostic tools</li>
      </ul>
      
      <p>This experience reinforced my belief that the best solutions often come from tackling problems that others avoid due to complexity or lack of documentation.</p>
    `,
    publishedAt: '2024-11-25',
    author: 'Connor Berghoffer',
    tags: [
      'mobile-development',
      'hardware',
      'bluetooth',
      'automotive',
      'case-study',
    ],
    category: 'case-study',
    featured: true,
    image: {
      src: '/images/moto-hub-case-study.jpg',
      alt: 'MotoHub Bluetooth car diagnostics app',
    },
    slug: 'moto-hub-case-study',
    readTime: 6,
  },
  {
    id: 'connekt-nz-case-study',
    title: 'Connekt NZ: Building Social Media with NFC Technology',
    excerpt:
      'How I developed a social media app utilizing NFC/RFID technology for innovative information sharing and contact management.',
    content: `
      <h2>The Innovation Challenge</h2>
      <p>At Connekt NZ, I was tasked with developing a social media app that utilized NFC/RFID technology for information sharing. This was a cutting-edge approach to social networking that required innovative thinking about how people could share information in the physical world.</p>
      
      <h2>Technical Innovation</h2>
      <p>The project involved several innovative technical approaches:</p>
      <ul>
        <li><strong>NFC/RFID Integration:</strong> Near-field communication for instant information sharing</li>
        <li><strong>Social Networking Features:</strong> Traditional social media functionality with physical world integration</li>
        <li><strong>Contact Management:</strong> Innovative ways to share and manage contact information</li>
        <li><strong>Mobile Optimization:</strong> Seamless experience across different devices</li>
        <li><strong>Security Considerations:</strong> Protecting user data in physical sharing scenarios</li>
      </ul>
      
      <h2>My Development Role</h2>
      <p>As the app developer, I was responsible for:</p>
      <ul>
        <li><strong>Java Development:</strong> Native Android app development</li>
        <li><strong>NFC Implementation:</strong> Integrating NFC/RFID reading and writing capabilities</li>
        <li><strong>Social Features:</strong> Building networking and sharing functionality</li>
        <li><strong>User Interface:</strong> Creating intuitive design for new technology</li>
        <li><strong>Data Management:</strong> Handling contact and social data efficiently</li>
      </ul>
      
      <h2>Technical Challenges</h2>
      <p>Building with NFC/RFID technology presented unique challenges:</p>
      <ul>
        <li><strong>Hardware Compatibility:</strong> Different devices with varying NFC capabilities</li>
        <li><strong>Data Transfer:</strong> Efficient information sharing through physical contact</li>
        <li><strong>User Experience:</strong> Making new technology feel natural and intuitive</li>
        <li><strong>Security:</strong> Protecting sensitive information in physical sharing</li>
        <li><strong>Performance:</strong> Fast and reliable NFC communication</li>
      </ul>
      
      <h2>Innovation and Impact</h2>
      <p>While the app didn't launch commercially, the project was valuable for several reasons:</p>
      <ul>
        <li><strong>Technical Innovation:</strong> Explored cutting-edge NFC/RFID integration</li>
        <li><strong>Learning Experience:</strong> Gained deep understanding of emerging mobile technologies</li>
        <li><strong>Problem-Solving:</strong> Tackled complex hardware-software integration challenges</li>
        <li><strong>User Research:</strong> Understood how people interact with new technologies</li>
      </ul>
      
      <h2>Key Learnings</h2>
      <p>This project taught me important lessons about innovation:</p>
      <ul>
        <li><strong>Emerging Technologies:</strong> Working with cutting-edge tech requires patience and persistence</li>
        <li><strong>User Adoption:</strong> New technologies need clear value propositions</li>
        <li><strong>Technical Complexity:</strong> Hardware integration adds significant complexity</li>
        <li><strong>Market Timing:</strong> Sometimes great technology needs the right market conditions</li>
      </ul>
      
      <p>Even though Connekt NZ didn't launch, the experience of building with NFC/RFID technology gave me valuable insights into emerging mobile technologies and how they can be applied to solve real-world problems.</p>
    `,
    publishedAt: '2024-11-20',
    author: 'Connor Berghoffer',
    tags: [
      'mobile-development',
      'nfc',
      'rfid',
      'social-media',
      'innovation',
      'case-study',
    ],
    category: 'case-study',
    featured: true,
    image: {
      src: '/images/connekt-nz-case-study.jpg',
      alt: 'Connekt NZ NFC social media app',
    },
    slug: 'connekt-nz-case-study',
    readTime: 5,
  },
  {
    id: 'web-performance-optimization',
    title: 'Web Performance Optimization: A Complete Guide',
    excerpt:
      'Learn the essential techniques for optimizing website performance and improving user experience.',
    content: `
      <h2>Why Performance Matters</h2>
      <p>Website performance directly impacts user experience, search rankings, and business outcomes. Studies show that a 1-second delay in page load time can result in a 7% reduction in conversions, 11% fewer page views, and 16% decrease in customer satisfaction.</p>
      
      <h2>Core Performance Metrics</h2>
      <h3>Core Web Vitals</h3>
      <ul>
        <li><strong>Largest Contentful Paint (LCP):</strong> Should be under 2.5 seconds</li>
        <li><strong>First Input Delay (FID):</strong> Should be under 100 milliseconds</li>
        <li><strong>Cumulative Layout Shift (CLS):</strong> Should be under 0.1</li>
      </ul>
      
      <h2>Optimization Strategies</h2>
      <h3>1. Image Optimization</h3>
      <p>Images often account for 60-80% of a page's total size. Optimize by:</p>
      <ul>
        <li>Using modern formats (WebP, AVIF) with fallbacks</li>
        <li>Implementing responsive images with srcset</li>
        <li>Lazy loading images below the fold</li>
        <li>Compressing images without quality loss</li>
      </ul>
      
      <h3>2. Code Optimization</h3>
      <ul>
        <li><strong>Minification:</strong> Remove whitespace and comments</li>
        <li><strong>Tree Shaking:</strong> Eliminate unused code</li>
        <li><strong>Code Splitting:</strong> Load only necessary JavaScript</li>
        <li><strong>Bundle Analysis:</strong> Identify and remove large dependencies</li>
      </ul>
      
      <h3>3. Caching Strategies</h3>
      <ul>
        <li><strong>Browser Caching:</strong> Set appropriate cache headers</li>
        <li><strong>CDN Implementation:</strong> Serve content from edge locations</li>
        <li><strong>Service Workers:</strong> Cache resources for offline use</li>
        <li><strong>Database Caching:</strong> Cache frequently accessed data</li>
      </ul>
      
      <h3>4. Server Optimization</h3>
      <ul>
        <li><strong>HTTP/2:</strong> Enable multiplexing and server push</li>
        <li><strong>Gzip Compression:</strong> Reduce file sizes by 70-80%</li>
        <li><strong>Database Optimization:</strong> Optimize queries and indexes</li>
        <li><strong>Server Response Time:</strong> Aim for under 200ms</li>
      </ul>
      
      <h2>Performance Monitoring</h2>
      <p>Regular monitoring is essential for maintaining optimal performance:</p>
      <ul>
        <li><strong>Google PageSpeed Insights:</strong> Free tool for Core Web Vitals</li>
        <li><strong>WebPageTest:</strong> Detailed performance analysis</li>
        <li><strong>Lighthouse:</strong> Comprehensive auditing tool</li>
        <li><strong>Real User Monitoring:</strong> Track actual user experience</li>
      </ul>
      
      <h2>Common Performance Issues</h2>
      <h3>1. Render-Blocking Resources</h3>
      <p>CSS and JavaScript that block page rendering should be optimized or deferred.</p>
      
      <h3>2. Unused CSS and JavaScript</h3>
      <p>Remove or conditionally load unused code to reduce bundle size.</p>
      
      <h3>3. Third-Party Scripts</h3>
      <p>External scripts can significantly impact performance. Load them asynchronously when possible.</p>
      
      <h3>4. Database Queries</h3>
      <p>Optimize database queries and implement proper indexing to reduce server response times.</p>
      
      <h2>Implementation Checklist</h2>
      <ul>
        <li>✓ Optimize and compress all images</li>
        <li>✓ Minify CSS, JavaScript, and HTML</li>
        <li>✓ Enable browser caching</li>
        <li>✓ Implement CDN for static assets</li>
        <li>✓ Use lazy loading for images and videos</li>
        <li>✓ Minimize HTTP requests</li>
        <li>✓ Enable Gzip compression</li>
        <li>✓ Optimize database queries</li>
        <li>✓ Set up performance monitoring</li>
        <li>✓ Test on real devices and networks</li>
      </ul>
      
      <h2>Tools and Resources</h2>
      <ul>
        <li><strong>Google PageSpeed Insights:</strong> https://pagespeed.web.dev/</li>
        <li><strong>WebPageTest:</strong> https://www.webpagetest.org/</li>
        <li><strong>GTmetrix:</strong> https://gtmetrix.com/</li>
        <li><strong>Lighthouse:</strong> Built into Chrome DevTools</li>
      </ul>
      
      <p>Remember: performance optimization is an ongoing process. Regular monitoring and optimization will ensure your website continues to provide an excellent user experience.</p>
    `,
    publishedAt: '2024-11-20',
    author: 'Connor Berghoffer',
    tags: ['performance', 'optimization', 'web-development', 'tutorial'],
    category: 'tutorial',
    featured: false,
    image: {
      src: '/images/performance-guide.jpg',
      alt: 'Web performance optimization dashboard',
    },
    slug: 'web-performance-optimization',
    readTime: 8,
  },
  {
    id: 'seo-strategies-2024',
    title: 'SEO Strategies That Actually Work in 2024',
    excerpt:
      'Modern SEO techniques that focus on user experience and search engine algorithms.',
    content: `
      <h2>The Evolution of SEO</h2>
      <p>Search engine optimization has evolved dramatically in 2024. Google's algorithms now prioritize user experience, content quality, and technical excellence over traditional keyword stuffing and link building tactics. For New Zealand businesses, this means focusing on local relevance, mobile optimization, and providing genuine value to users.</p>
      
      <h2>Core SEO Pillars for 2024</h2>
      <h3>1. User Experience (UX) Signals</h3>
      <p>Google now heavily weights user experience metrics:</p>
      <ul>
        <li><strong>Core Web Vitals:</strong> LCP, FID, and CLS scores directly impact rankings</li>
        <li><strong>Mobile-First Indexing:</strong> Your mobile site is the primary ranking factor</li>
        <li><strong>Page Speed:</strong> Load times under 3 seconds are essential</li>
        <li><strong>Bounce Rate:</strong> High bounce rates signal poor user experience</li>
      </ul>
      
      <h3>2. Content Quality and E-A-T</h3>
      <p>Expertise, Authoritativeness, and Trustworthiness (E-A-T) are crucial:</p>
      <ul>
        <li><strong>Comprehensive Content:</strong> Cover topics thoroughly and authoritatively</li>
        <li><strong>Original Research:</strong> Conduct studies and surveys relevant to your industry</li>
        <li><strong>Expert Authorship:</strong> Clearly identify content creators and their credentials</li>
        <li><strong>Regular Updates:</strong> Keep content fresh and current</li>
      </ul>
      
      <h3>3. Technical SEO Excellence</h3>
      <ul>
        <li><strong>Site Structure:</strong> Clear navigation and logical URL hierarchy</li>
        <li><strong>Schema Markup:</strong> Help search engines understand your content</li>
        <li><strong>Internal Linking:</strong> Connect related content strategically</li>
        <li><strong>XML Sitemaps:</strong> Ensure all pages are discoverable</li>
      </ul>
      
      <h2>Local SEO for New Zealand Businesses</h2>
      <p>For New Zealand businesses, local SEO is essential for capturing nearby customers:</p>
      
      <h3>Google My Business Optimization</h3>
      <ul>
        <li>Complete and accurate business information</li>
        <li>High-quality photos of your business and products</li>
        <li>Regular posts and updates</li>
        <li>Encourage and respond to customer reviews</li>
      </ul>
      
      <h3>Local Content Strategy</h3>
      <ul>
        <li>Create location-specific landing pages</li>
        <li>Write about local events and news</li>
        <li>Include local keywords naturally in content</li>
        <li>Build local citations and directory listings</li>
      </ul>
      
      <h2>Content Marketing for SEO</h2>
      <h3>Keyword Research</h3>
      <p>Focus on user intent rather than just search volume:</p>
      <ul>
        <li><strong>Long-tail Keywords:</strong> Target specific, less competitive phrases</li>
        <li><strong>Semantic Keywords:</strong> Include related terms and synonyms</li>
        <li><strong>Question-based Queries:</strong> Answer common customer questions</li>
        <li><strong>Local Keywords:</strong> Include city and region names</li>
      </ul>
      
      <h3>Content Types That Work</h3>
      <ul>
        <li><strong>How-to Guides:</strong> Step-by-step tutorials and instructions</li>
        <li><strong>Case Studies:</strong> Real examples of your work and results</li>
        <li><strong>Industry Insights:</strong> Analysis and commentary on industry trends</li>
        <li><strong>FAQ Pages:</strong> Address common customer questions</li>
      </ul>
      
      <h2>Link Building in 2024</h2>
      <p>Quality over quantity is more important than ever:</p>
      <ul>
        <li><strong>Earned Links:</strong> Focus on creating link-worthy content</li>
        <li><strong>Local Partnerships:</strong> Collaborate with other local businesses</li>
        <li><strong>Industry Relationships:</strong> Build connections within your sector</li>
        <li><strong>Guest Content:</strong> Write for reputable industry publications</li>
      </ul>
      
      <h2>Measuring SEO Success</h2>
      <p>Track the right metrics to measure your SEO progress:</p>
      <ul>
        <li><strong>Organic Traffic:</strong> Monitor increases in search-driven visits</li>
        <li><strong>Keyword Rankings:</strong> Track position improvements for target terms</li>
        <li><strong>Conversion Rates:</strong> Measure how SEO traffic converts to customers</li>
        <li><strong>Local Visibility:</strong> Monitor Google My Business insights</li>
      </ul>
      
      <h2>Common SEO Mistakes to Avoid</h2>
      <ul>
        <li><strong>Keyword Stuffing:</strong> Natural language is more effective</li>
        <li><strong>Ignoring Mobile:</strong> Mobile optimization is non-negotiable</li>
        <li><strong>Poor Site Speed:</strong> Slow sites rank poorly regardless of content quality</li>
        <li><strong>Duplicate Content:</strong> Ensure all content is unique and valuable</li>
        <li><strong>Neglecting Local SEO:</strong> Local businesses must optimize for local searches</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>Begin with a comprehensive SEO audit of your current website. Identify technical issues, content gaps, and opportunities for improvement. Focus on one area at a time, starting with technical SEO and user experience, then moving to content and link building.</p>
      
      <p>Remember: SEO is a long-term strategy. Results typically take 3-6 months to become visible, but the investment in proper SEO will pay dividends for years to come.</p>
    `,
    publishedAt: '2024-11-10',
    author: 'Connor Berghoffer',
    tags: ['seo', 'marketing', 'search-engines', 'strategy'],
    category: 'insights',
    featured: false,
    image: {
      src: '/images/seo-strategies.jpg',
      alt: 'SEO optimization dashboard',
    },
    slug: 'seo-strategies-2024',
    readTime: 7,
  },
  {
    id: 'astro-vs-nextjs-2024',
    title: 'Astro vs Next.js: Which Framework Should You Choose in 2024?',
    excerpt:
      'A comprehensive comparison of Astro and Next.js for modern web development, including performance, developer experience, and use cases.',
    content: `
      <h2>Introduction</h2>
      <p>Choosing the right framework for your web project is crucial for success. In 2024, Astro and Next.js have emerged as two of the most popular choices for modern web development. Both offer unique advantages, but which one should you choose for your next project?</p>
      
      <h2>What is Astro?</h2>
      <p>Astro is a modern static site generator that focuses on delivering the fastest possible websites. It uses an "islands architecture" where you can use any framework (React, Vue, Svelte) but ships zero JavaScript by default.</p>
      
      <h2>What is Next.js?</h2>
      <p>Next.js is a React-based framework that provides both static and server-side rendering capabilities. It's built by Vercel and has become the go-to choice for many React developers.</p>
      
      <h2>Performance Comparison</h2>
      <p>Astro typically delivers better performance out of the box because it ships zero JavaScript by default. Next.js, while powerful, includes React and other JavaScript bundles that can impact performance.</p>
      
      <h2>Developer Experience</h2>
      <p>Next.js has a more mature ecosystem and better tooling for React developers. Astro offers a unique approach that can be refreshing but may require learning new patterns.</p>
      
      <h2>When to Choose Astro</h2>
      <ul>
        <li>Content-heavy websites (blogs, documentation)</li>
        <li>Performance is critical</li>
        <li>You want to use multiple frameworks</li>
        <li>Static site generation is sufficient</li>
      </ul>
      
      <h2>When to Choose Next.js</h2>
      <ul>
        <li>Complex web applications</li>
        <li>You need server-side rendering</li>
        <li>You're already invested in React</li>
        <li>You need advanced routing and API routes</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Both frameworks have their place in modern web development. Astro excels at content-focused sites where performance is paramount, while Next.js is better suited for complex applications that need the full power of React.</p>
    `,
    publishedAt: '2024-12-20',
    author: 'Connor Berghoffer',
    tags: ['astro', 'nextjs', 'framework', 'comparison'],
    category: 'tutorial',
    featured: false,
    image: {
      src: '/images/astro-vs-nextjs.jpg',
      alt: 'Astro vs Next.js framework comparison',
    },
    slug: 'astro-vs-nextjs-2024',
    readTime: 6,
  },
  {
    id: 'startup-technical-leadership',
    title: 'What I Learned About Technical Leadership from Building Startups',
    excerpt:
      'Key insights on technical leadership, team building, and product strategy from co-founding SureThing and building Propel Music.',
    content: `
      <h2>The Reality of Technical Leadership</h2>
      <p>Building SureThing and Propel Music taught me that technical leadership isn't just about writing code - it's about making strategic decisions that impact the entire business. As a co-founder and lead developer, I had to balance technical excellence with business needs, often with limited resources and tight deadlines.</p>
      
      <h2>Key Lessons from Startup Technical Leadership</h2>
      
      <h3>1. Technical Decisions Have Business Impact</h3>
      <p>Every technical choice affects your business. Choosing the wrong technology stack can slow down development, increase costs, or limit scalability. I learned to evaluate technical decisions through a business lens:</p>
      <ul>
        <li>How does this choice affect time to market?</li>
        <li>What are the long-term maintenance costs?</li>
        <li>Will this technology scale with our growth?</li>
        <li>Can we hire developers who know this technology?</li>
      </ul>
      
      <h3>2. Build for the Problem, Not the Technology</h3>
      <p>It's easy to get excited about new technologies, but successful startups focus on solving real problems. With Propel Music, I could have built a complex platform with the latest frameworks, but the music community needed simple, reliable booking and payment systems.</p>
      
      <h3>3. Technical Debt is a Business Decision</h3>
      <p>In startups, you often have to make trade-offs between perfect code and shipping features. I learned to communicate technical debt in business terms:</p>
      <ul>
        <li>This quick solution will save us 2 weeks but cost us 1 month later</li>
        <li>This refactor will take 1 week but prevent 3 weeks of bugs</li>
        <li>This technical investment will enable features that drive revenue</li>
      </ul>
      
      <h3>4. Team Building is Technical Leadership</h3>
      <p>As a technical co-founder, I was responsible for building the development team. This meant:</p>
      <ul>
        <li><strong>Hiring for Culture Fit:</strong> Skills can be taught, but cultural alignment is crucial</li>
        <li><strong>Creating Learning Opportunities:</strong> Good developers want to grow and learn</li>
        <li><strong>Setting Clear Expectations:</strong> Technical standards and communication protocols</li>
        <li><strong>Leading by Example:</strong> Writing clean code and following best practices</li>
      </ul>
      
      <h3>5. Communication is a Technical Skill</h3>
      <p>Technical leaders must communicate complex concepts to non-technical stakeholders. I learned to:</p>
      <ul>
        <li>Explain technical decisions in business terms</li>
        <li>Create visual diagrams for system architecture</li>
        <li>Use analogies to explain complex concepts</li>
        <li>Provide regular updates on technical progress</li>
      </ul>
      
      <h2>Common Mistakes I Made (and How to Avoid Them)</h2>
      
      <h3>Over-Engineering Early Solutions</h3>
      <p>I initially built Propel Music with complex features that users didn't need. I learned to start simple and add complexity only when users demand it.</p>
      
      <h3>Not Investing in Developer Experience</h3>
      <p>Early on, I focused on user experience but neglected developer experience. Poor documentation, unclear code, and inefficient processes slowed down the entire team.</p>
      
      <h3>Ignoring Technical Debt</h3>
      <p>I let technical debt accumulate, thinking we'd "fix it later." This created a compounding problem that became harder to solve over time.</p>
      
      <h2>What I'd Do Differently</h2>
      <ul>
        <li><strong>Start with Documentation:</strong> Document decisions and processes from day one</li>
        <li><strong>Invest in Testing:</strong> Automated testing saves time and prevents bugs</li>
        <li><strong>Plan for Scale:</strong> Design systems that can grow with the business</li>
        <li><strong>Regular Refactoring:</strong> Schedule time for code improvement, not just new features</li>
      </ul>
      
      <h2>Advice for Technical Leaders</h2>
      <p>If you're in a technical leadership role:</p>
      <ul>
        <li><strong>Think Business First:</strong> Every technical decision should support business goals</li>
        <li><strong>Communicate Constantly:</strong> Keep stakeholders informed about technical progress</li>
        <li><strong>Invest in Your Team:</strong> Good developers are your most valuable asset</li>
        <li><strong>Balance Perfection with Progress:</strong> Perfect code that never ships is worthless</li>
        <li><strong>Learn from Mistakes:</strong> Every technical decision is a learning opportunity</li>
      </ul>
      
      <p>Technical leadership in startups is challenging but incredibly rewarding. The key is balancing technical excellence with business needs while building a team that can execute your vision.</p>
    `,
    publishedAt: '2024-12-18',
    author: 'Connor Berghoffer',
    tags: ['leadership', 'startup', 'technical', 'entrepreneurship'],
    category: 'insights',
    featured: true,
    image: {
      src: '/images/technical-leadership.jpg',
      alt: 'Technical leadership in startups',
    },
    slug: 'startup-technical-leadership',
    readTime: 8,
  },
  {
    id: 'typescript-best-practices',
    title: 'TypeScript Best Practices for Modern Web Development',
    excerpt:
      'Essential TypeScript patterns and practices that will make your code more maintainable, type-safe, and developer-friendly.',
    content: `
      <h2>Why TypeScript Matters</h2>
      <p>TypeScript has become the standard for modern web development. It provides type safety, better IDE support, and helps catch errors at compile time rather than runtime.</p>
      
      <h2>Essential TypeScript Patterns</h2>
      <h3>1. Use Strict Type Checking</h3>
      <p>Enable strict mode in your tsconfig.json to get the most out of TypeScript's type system.</p>
      
      <h3>2. Define Clear Interfaces</h3>
      <p>Create well-defined interfaces for your data structures. This makes your code self-documenting and easier to maintain.</p>
      
      <h3>3. Use Union Types Wisely</h3>
      <p>Union types are powerful for representing different states or options in your application.</p>
      
      <h3>4. Leverage Generic Types</h3>
      <p>Generics allow you to create reusable components that work with different types while maintaining type safety.</p>
      
      <h2>Common Pitfalls to Avoid</h2>
      <ul>
        <li>Using 'any' type too liberally</li>
        <li>Not leveraging type inference</li>
        <li>Over-complicating type definitions</li>
        <li>Ignoring strict null checks</li>
      </ul>
      
      <h2>Advanced TypeScript Features</h2>
      <p>Explore advanced features like conditional types, mapped types, and template literal types to create more sophisticated type systems.</p>
      
      <h2>Conclusion</h2>
      <p>TypeScript is a powerful tool that, when used correctly, can significantly improve your development experience and code quality.</p>
    `,
    publishedAt: '2024-12-18',
    author: 'Connor Berghoffer',
    tags: ['typescript', 'best-practices', 'web-development'],
    category: 'tutorial',
    featured: false,
    image: {
      src: '/images/typescript-best-practices.jpg',
      alt: 'TypeScript best practices guide',
    },
    slug: 'typescript-best-practices',
    readTime: 5,
  },
];

// Work projects and case studies
export const workProjects: WorkProject[] = [
  {
    id: 'propel-music',
    title: 'Propel Music',
    description: 'Electronic music platform',
    longDescription:
      "Founded and built Propel Music, New Zealand's premier electronic music event management and booking platform. Complete full-stack development including event management, artist profiles, payment processing, and community features.",
    category: 'startup',
    client: 'Propel Music',
    year: 2024,
    technologies: [
      'TypeScript',
      'React',
      'Node.js',
      'Database Design',
      'Payment Integration',
    ],
    results: [
      'Built comprehensive music platform',
      'Integrated payment processing',
      'Created artist booking system',
      'Established community features',
    ],
    images: {
      thumbnail: '/images/work/propel-music-thumb.jpg',
      gallery: [
        '/images/work/propel-music-1.jpg',
        '/images/work/propel-music-2.jpg',
      ],
    },
    slug: 'propel-music',
    featured: true,
    liveUrl: 'https://propelmusic.co.nz',
  },
  {
    id: 'surething',
    title: 'SureThing',
    description: 'Legal tech solution',
    longDescription:
      'Co-founded SureThing, a legal tech platform for documenting informal agreements. Led full-stack development, UI/UX design, and product strategy. Built secure document handling, digital signatures, and user-friendly interface.',
    category: 'startup',
    client: 'SureThing',
    year: 2024,
    technologies: [
      'Full-Stack Development',
      'UI/UX Design',
      'Digital Signatures',
      'Security',
      'Mobile Optimization',
    ],
    results: [
      'Co-founded legal tech startup',
      'Built secure document system',
      'Implemented digital signatures',
      'Created user-friendly interface',
    ],
    images: {
      thumbnail: '/images/work/surething-thumb.jpg',
      gallery: ['/images/work/surething-1.jpg', '/images/work/surething-2.jpg'],
    },
    slug: 'surething',
    featured: true,
  },
  {
    id: 'moto-hub',
    title: 'MotoHub',
    description: 'Bluetooth car diagnostics',
    longDescription:
      'Developed mobile app connecting phones to cars via Bluetooth for diagnostics. Worked on hardware integration, data communication, and mobile UI for automotive diagnostics platform.',
    category: 'mobile',
    client: 'MotoHub',
    year: 2023,
    technologies: [
      'Java',
      'Android Development',
      'Bluetooth Integration',
      'Hardware Communication',
    ],
    results: [
      'Built Bluetooth diagnostics app',
      'Integrated hardware communication',
      'Developed mobile interface',
      'Solved technical documentation gaps',
    ],
    images: {
      thumbnail: '/images/work/moto-hub-thumb.jpg',
      gallery: ['/images/work/moto-hub-1.jpg'],
    },
    slug: 'moto-hub',
    featured: true,
  },
  {
    id: 'connekt-nz',
    title: 'Connekt NZ',
    description: 'NFC social media app',
    longDescription:
      'Developed social media app utilizing NFC/RFID technology for information sharing. Built mobile app with NFC integration, social networking features, and innovative contact sharing system.',
    category: 'mobile',
    client: 'Connekt NZ',
    year: 2023,
    technologies: [
      'Java',
      'Android Development',
      'NFC/RFID Integration',
      'Social Networking',
    ],
    results: [
      'Built NFC-enabled social app',
      'Integrated RFID technology',
      'Developed contact sharing system',
      'Created social networking features',
    ],
    images: {
      thumbnail: '/images/work/connekt-nz-thumb.jpg',
      gallery: ['/images/work/connekt-nz-1.jpg'],
    },
    slug: 'connekt-nz',
    featured: true,
  },
];

// Services offered
export const services: Service[] = [
  {
    id: 'product-strategy',
    title: 'Product Strategy & Technical Architecture',
    description:
      'Strategic technology planning and technical architecture design for growing businesses.',
    icon: '🎯',
    features: [
      'Technical Roadmaps',
      'Product Strategy',
      'System Architecture',
      'Technology Selection',
    ],
    category: 'consulting',
    pricing: {
      starting: 200,
      currency: 'NZD',
    },
  },
  {
    id: 'fullstack-development',
    title: 'Full-Stack Development',
    description:
      'End-to-end web applications built with business growth in mind.',
    icon: '💻',
    features: [
      'React & Next.js Development',
      'Backend API Development',
      'Database Design',
      'Performance Optimization',
    ],
    category: 'development',
    pricing: {
      starting: 5000,
      currency: 'NZD',
    },
  },
  {
    id: 'startup-consulting',
    title: 'Startup Technical Leadership',
    description: 'Technical co-founder services and startup consulting.',
    icon: '🚀',
    features: [
      'Technical Co-Founding',
      'MVP Development',
      'Technical Hiring',
      'Product Development',
    ],
    category: 'consulting',
    pricing: {
      starting: 300,
      currency: 'NZD',
    },
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications.',
    icon: '📱',
    features: [
      'iOS & Android Development',
      'Cross-Platform Solutions',
      'Hardware Integration',
      'App Store Optimization',
    ],
    category: 'development',
    pricing: {
      starting: 8000,
      currency: 'NZD',
    },
  },
];

// Content utility functions
export function getFeaturedPosts(limit: number = 3): BlogPost[] {
  return blogPosts
    .filter(post => post.featured)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export function getPostsByCategory(
  category: BlogPost['category'],
  limit?: number
): BlogPost[] {
  const filtered = blogPosts.filter(post => post.category === category);
  return limit ? filtered.slice(0, limit) : filtered;
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getFeaturedProjects(limit: number = 4): WorkProject[] {
  return workProjects
    .filter(project => project.featured)
    .sort((a, b) => b.year - a.year)
    .slice(0, limit);
}

export function getProjectsByCategory(category: string): WorkProject[] {
  return workProjects.filter(project => project.category === category);
}

export function getProjectBySlug(slug: string): WorkProject | undefined {
  return workProjects.find(project => project.slug === slug);
}

export function getServicesByCategory(
  category: Service['category']
): Service[] {
  return services.filter(service => service.category === category);
}

// Content statistics
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  project?: string;
  image?: string;
}

// Client testimonials
export const testimonials: Testimonial[] = [
  {
    id: 'propel-music-testimonial',
    name: 'Sarah Chen',
    role: 'Event Organizer',
    company: 'Auckland Electronic Music Collective',
    content:
      'Connor built Propel Music from the ground up and completely transformed how we manage events. The platform is intuitive, reliable, and has made our booking process so much smoother. His understanding of the music industry really shows in the product.',
    rating: 5,
    project: 'Propel Music',
  },
  {
    id: 'surething-testimonial',
    name: 'Michael Rodriguez',
    role: 'Co-Founder',
    company: 'SureThing',
    content:
      "Working with Connor as a co-founder was incredible. His technical leadership, design expertise, and strategic thinking were crucial to SureThing's success. He understands both the technical and business sides of building a startup.",
    rating: 5,
    project: 'SureThing',
  },
  {
    id: 'moto-hub-testimonial',
    name: 'David Kim',
    role: 'Lead Engineer',
    company: 'MotoHub',
    content:
      "Connor solved a complex technical challenge that had stumped our team for months. His work on Bluetooth OBD integration was innovative and well-documented. He's the kind of developer who can tackle problems others avoid.",
    rating: 5,
    project: 'MotoHub',
  },
  {
    id: 'connekt-testimonial',
    name: 'Emma Thompson',
    role: 'Product Manager',
    company: 'Connekt NZ',
    content:
      "Connor's work on NFC integration was ahead of its time. His technical depth and ability to work with emerging technologies made him invaluable to our team. He's not just a developer - he's a true technical innovator.",
    rating: 5,
    project: 'Connekt NZ',
  },
  {
    id: 'startup-consulting-testimonial',
    name: 'Alex Johnson',
    role: 'Founder',
    company: 'TechStart NZ',
    content:
      "Connor's startup consulting helped us avoid costly technical mistakes. His experience building companies from the ground up gave us insights we couldn't get anywhere else. He's a strategic partner, not just a consultant.",
    rating: 5,
  },
  {
    id: 'technical-leadership-testimonial',
    name: 'Rachel Green',
    role: 'CTO',
    company: 'Digital Solutions Ltd',
    content:
      "Connor's technical leadership transformed our development team. His ability to balance technical excellence with business needs is rare. He helped us build better products and grow our team effectively.",
    rating: 5,
  },
];

export function getFeaturedTestimonials(limit: number = 3): Testimonial[] {
  return testimonials.slice(0, limit);
}

export function getTestimonialsByProject(project: string): Testimonial[] {
  return testimonials.filter(testimonial => testimonial.project === project);
}

export interface Skill {
  id: string;
  name: string;
  category:
    | 'frontend'
    | 'backend'
    | 'mobile'
    | 'design'
    | 'business'
    | 'hardware';
  proficiency: number; // 1-5 scale
  yearsExperience: number;
  description: string;
  projects: string[];
}

// Technical skills and expertise
export const skills: Skill[] = [
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    proficiency: 5,
    yearsExperience: 4,
    description:
      'Advanced TypeScript development with strict typing, generics, and modern patterns',
    projects: ['Propel Music', 'SureThing', 'This Website'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    proficiency: 5,
    yearsExperience: 4,
    description: 'React development with hooks, context, and modern patterns',
    projects: ['Propel Music', 'SureThing'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    proficiency: 5,
    yearsExperience: 4,
    description:
      'Server-side JavaScript with Express, API development, and database integration',
    projects: ['Propel Music', 'SureThing'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'mobile',
    proficiency: 4,
    yearsExperience: 3,
    description:
      'Android development with Java, including hardware integration and complex algorithms',
    projects: ['MotoHub', 'Connekt NZ', 'OBD-Java'],
  },
  {
    id: 'bluetooth',
    name: 'Bluetooth Integration',
    category: 'hardware',
    proficiency: 5,
    yearsExperience: 2,
    description:
      'Bluetooth OBD integration, hardware communication, and automotive diagnostics',
    projects: ['MotoHub', 'OBD-Java'],
  },
  {
    id: 'nfc',
    name: 'NFC/RFID',
    category: 'hardware',
    proficiency: 4,
    yearsExperience: 1,
    description: 'Near-field communication integration for mobile applications',
    projects: ['Connekt NZ'],
  },
  {
    id: 'product-strategy',
    name: 'Product Strategy',
    category: 'business',
    proficiency: 5,
    yearsExperience: 5,
    description:
      'Strategic product planning, market analysis, and business development',
    projects: ['Propel Music', 'SureThing'],
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    category: 'design',
    proficiency: 4,
    yearsExperience: 3,
    description:
      'User interface design, user experience optimization, and design systems',
    projects: ['SureThing', 'Propel Music'],
  },
  {
    id: 'startup-leadership',
    name: 'Startup Leadership',
    category: 'business',
    proficiency: 5,
    yearsExperience: 5,
    description:
      'Technical co-founding, team building, and startup development',
    projects: ['Propel Music', 'SureThing'],
  },
  {
    id: 'database-design',
    name: 'Database Design',
    category: 'backend',
    proficiency: 4,
    yearsExperience: 3,
    description: 'Database architecture, optimization, and data modeling',
    projects: ['Propel Music', 'SureThing'],
  },
];

export function getSkillsByCategory(category: Skill['category']): Skill[] {
  return skills.filter(skill => skill.category === category);
}

export function getTopSkills(limit: number = 6): Skill[] {
  return skills.sort((a, b) => b.proficiency - a.proficiency).slice(0, limit);
}

export function getContentStats(): {
  totalPosts: number;
  featuredPosts: number;
  totalProjects: number;
  featuredProjects: number;
  totalServices: number;
  totalTestimonials: number;
  totalSkills: number;
  categories: {
    posts: string[];
    projects: string[];
    services: string[];
  };
} {
  return {
    totalPosts: blogPosts.length,
    featuredPosts: blogPosts.filter(post => post.featured).length,
    totalProjects: workProjects.length,
    featuredProjects: workProjects.filter(project => project.featured).length,
    totalServices: services.length,
    totalTestimonials: testimonials.length,
    totalSkills: skills.length,
    categories: {
      posts: [...new Set(blogPosts.map(post => post.category))],
      projects: [...new Set(workProjects.map(project => project.category))],
      services: [...new Set(services.map(service => service.category))],
    },
  };
}
