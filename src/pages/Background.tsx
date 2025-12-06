import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Portfolio items with expanded content
const portfolio = [
  {
    title: 'OpenIDEO',
    description: 'Taking IDEO\'s Design Thinking process to the world for social impact.',
    period: '2010–2015',
    image: null,
    videoId: 'wQn1AfpQzoU',
    expandedContent: {
      role: 'Co-founder',
      details: 'Started in 2010, I co-founded OpenIDEO.com with Tom Hulme and Haiyan Zhang. We wanted to take the way that IDEO has innovated for 40 years and put it online for everyone to take part in making a dent in big systemic challenges like women\'s health, sanitation, and climate change.',
      highlights: [
        'Built community of 100,000+ people from almost all the world\'s countries',
        'Won the prestigious Webby award, beating Twitter to the community category',
        'Secured major partnership with DFID (now Amplify) – the largest project IDEO had ever sold at the time',
        'Helped grow the business, hire the team and evolve challenge management',
      ],
    },
  },
  {
    title: 'OI Engine',
    description: 'White-label open innovation platform extending IDEO\'s value beyond consulting.',
    period: '2012–2014',
    image: null,
    expandedContent: {
      role: 'Co-founder & CEO',
      details: 'Co-founded and was CEO for this software business to extend IDEO\'s value beyond consulting. Doubled revenue and led the business to reach break-even. Responsibilities included board relations, public speaking, and growing the business.',
      highlights: [
        'Doubled revenue and achieved break-even',
        'Clients included HPE, British Airways, Deutsche Bank, Al Jazeera',
        'Partnership with Ashoka ChangeMakers',
        'Led board relations and business development',
      ],
    },
  },
  {
    title: 'Generali',
    description: 'Large-scale innovation transformation for Italian insurance giant.',
    period: '2014–2017',
    image: null,
    expandedContent: {
      role: 'Program Lead, IDEO',
      details: 'Led a large transformation program to help Italian insurance giant Generali deliver against its innovation goals. IDEO and Generali had a three year relationship which resulted in multiple new service propositions, some of which have since gone to market, as well as an innovation capability in the form of a network spanning a central competency centre and regional companies.',
      highlights: [
        'Designed Innovation Network spanning central and regional companies',
        'Delivered Design Thinking training across the organisation',
        'Multiple new service propositions taken to market',
        'Created economies of scale across geographies',
      ],
    },
  },
  {
    title: 'HackFWD',
    description: 'Designing a startup incubator for Europe with IDEO.',
    period: '2010–2011',
    image: '/images/hackfwd_1.jpg',
    videoId: '12371074',
    videoType: 'vimeo',
    expandedContent: {
      role: 'Organisation Design Lead, IDEO',
      details: 'Lars Hinrichs had a vision: to spark a movement of startups in Europe. But the ecosystem in Europe was very different to Silicon Valley – it required a different approach. IDEO was brought on board to design and build the organisation and its value proposition from scratch. I led the organisation design component, helping to figure out the recruitment model, staffing, competencies, and how internal values would support the external brand.',
      highlights: [
        'Launched in 2010 and ran successfully for three years',
        'Helped at least 14 successful startups come to life',
        'Alumni include Infogr.am, Cobook, and FlockOfBirds',
        'Designed unique approach for European startup ecosystem',
      ],
    },
  },
  {
    title: 'Design Improv',
    description: 'An approach to solving problems that draws on Improv Theatre.',
    period: '2007–2009',
    image: '/images/design-improv.jpg',
    expandedContent: {
      role: 'Creator',
      details: 'Design Improv uses a kit of instruction cards (suggesting improv games and techniques) and props (like Velcro shapes and mats) which aid the creation, testing and development of interaction design-related products and services. Originally developed as my master\'s thesis, it became a workshop format I ran for clients and design schools.',
      highlights: [
        'Delivered workshops for the Design Council and Hasbro',
        'Picked up by UAL Central Saint Martins for their product design program',
        'Used to help students win international France Telecom competition',
        'Game platform allowing designers and non-designers to speak the same language',
      ],
    },
  },
  {
    title: 'Collabolla',
    description: 'A game that changes how you think about collaboration.',
    period: '2006',
    image: '/images/collabolla.jpg',
    expandedContent: {
      role: 'Co-creator',
      details: 'Collabolla takes the controls of a familiar 80s arcade game, PacMan, and divides them up between two players, forcing them to work together to complete the game. To make it more fun, players control PacMan using inflatable Space Hoppers. Created with Simone Pia and Jennifer Bove.',
      highlights: [
        'Exhibited at the V&A in London',
        'Shown at Salone del Mobile in Milan',
        'Featured on the BBC',
        'Exhibited in multiple international design and art exhibitions',
      ],
    },
  },
]

// Talks with expanded content
const talks = [
  {
    title: 'All Together Now',
    event: 'TEDx Berlin',
    year: '2014',
    videoId: 'TEJdcx2Otas',
    description: 'On the power of collaborative creativity and designing for collective intelligence.',
    featured: true,
  },
  {
    title: 'Scaling Creative Confidence',
    event: 'ABC Continuity Forum',
    year: '2014',
    videoId: '113218329',
    videoType: 'vimeo',
    description: 'On the importance of creativity and how to scale creativity to solve social challenges.',
  },
  {
    title: 'The Perfect Match',
    event: 'The Economist',
    year: '2015',
    videoId: 'q90BTIDlZ0g',
    description: 'On finding the perfect match between technology and human needs.',
  },
  {
    title: 'Crowdsourcing Innovation',
    event: 'Crowdsourcing Week',
    year: '2014',
    videoId: 'Tyr9TRGANi4',
    description: 'On harnessing collective intelligence for innovation and social impact.',
  },
  {
    title: 'Innovation Ecosystems',
    event: 'The Economist',
    year: '2014',
    videoId: 'fzTSljsWVBs',
    description: 'On building innovation ecosystems and collaborative design.',
  },
  {
    title: 'Collaborative Design for Social Good',
    event: 'AIGA Compostmodern',
    year: '2011',
    videoId: '22865094',
    videoType: 'vimeo',
    description: 'Shortly after OpenIDEO launched, on the potential of connective technologies to solve social issues.',
  },
  {
    title: 'Jeep Compass Advert',
    event: 'TV Commercial',
    year: '2008',
    videoId: 'FxdhTXY1DkQ',
    description: 'A brief acting career in a Jeep Compass commercial.',
  },
]

// Medium RSS feed type
interface MediumPost {
  title: string
  pubDate: string
  link: string
}

export default function Background() {
  const [expandedPortfolio, setExpandedPortfolio] = useState<number | null>(null)
  const [expandedTalk, setExpandedTalk] = useState<number | null>(null)
  const [posts, setPosts] = useState<MediumPost[]>([])
  const [postsLoading, setPostsLoading] = useState(true)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  // Fetch Medium posts via RSS
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch(
          'https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@_natw'
        )
        const data = await res.json()
        if (data.items) {
          setPosts(data.items.map((item: { title: string; pubDate: string; link: string }) => ({
            title: item.title,
            pubDate: item.pubDate,
            link: item.link,
          })))
        }
      } catch (err) {
        console.error('Failed to fetch Medium posts:', err)
      } finally {
        setPostsLoading(false)
      }
    }
    fetchPosts()
  }, [])

  const featuredTalk = talks.find(t => t.featured)
  const otherTalks = talks.filter(t => !t.featured)

  return (
    <>
      <main className="container">
        {/* Header */}
        <header className="page-header">
          <Link to="/" className="back-link">← Back</Link>
          <h1>Background</h1>
          <p className="intro">
            Examples of my work – most of which centre around a passion to help people be better together.
          </p>
        </header>

        {/* Featured Talk */}
        <section>
          <p className="section-number">01</p>
          <h2>Featured Talk</h2>
          <div className="featured-card">
            <div className="video-container">
              <iframe
                src={`https://www.youtube.com/embed/${featuredTalk?.videoId}`}
                title={featuredTalk?.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="featured-info">
              <h3>{featuredTalk?.title}</h3>
              <p className="meta">{featuredTalk?.event}, {featuredTalk?.year}</p>
              <p>{featuredTalk?.description}</p>
            </div>
          </div>
        </section>

        {/* Other Talks */}
        <section>
          <p className="section-number">02</p>
          <h2>Other Talks</h2>
          <div className="portfolio-grid">
            {otherTalks.map((talk, i) => (
              <div
                key={i}
                className={`portfolio-item expandable ${expandedTalk === i ? 'expanded' : ''}`}
                onClick={() => expandedTalk !== i && setExpandedTalk(i)}
              >
                {/* Close button */}
                <button
                  className={`close-btn ${expandedTalk === i ? 'visible' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setExpandedTalk(null)
                  }}
                  aria-label="Close"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                {/* Collapsed content */}
                <div className="collapsed-content">
                  <div className="number">0{i + 1}</div>
                  <h3>{talk.title}</h3>
                  <p className="period">{talk.event}, {talk.year}</p>
                  <p>{talk.description}</p>
                  {talk.videoId && <span className="expand-hint">Click to watch →</span>}
                </div>

                {/* Expanded content */}
                <div className="expanded-content">
                  <div className="expanded-header">
                    <div className="number">0{i + 1}</div>
                    <div>
                      <h3>{talk.title}</h3>
                      <p className="period">{talk.event}, {talk.year}</p>
                    </div>
                  </div>
                  {talk.videoId && (
                    <div className="expanded-video">
                      <iframe
                        src={talk.videoType === 'vimeo'
                          ? `https://player.vimeo.com/video/${talk.videoId}`
                          : `https://www.youtube.com/embed/${talk.videoId}`}
                        title={talk.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                  <p className="expanded-details">{talk.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio */}
        <section>
          <p className="section-number">03</p>
          <h2>Selected Work</h2>
          <div className="portfolio-grid">
            {portfolio.map((item, i) => (
              <div
                key={i}
                className={`portfolio-item expandable ${expandedPortfolio === i ? 'expanded' : ''}`}
                onClick={() => expandedPortfolio !== i && setExpandedPortfolio(i)}
              >
                {/* Close button */}
                <button
                  className={`close-btn ${expandedPortfolio === i ? 'visible' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    setExpandedPortfolio(null)
                  }}
                  aria-label="Close"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>

                {/* Collapsed content */}
                <div className="collapsed-content">
                  <div className="number">0{i + 1}</div>
                  <h3>{item.title}</h3>
                  <p className="period">{item.period}</p>
                  <p>{item.description}</p>
                  <span className="expand-hint">Click to explore →</span>
                </div>

                {/* Expanded content */}
                <div className="expanded-content">
                  <div className="expanded-header">
                    <div className="number">0{i + 1}</div>
                    <div>
                      <h3>{item.title}</h3>
                      <p className="role">{item.expandedContent.role}</p>
                      <p className="period">{item.period}</p>
                    </div>
                  </div>

                  <div className="expanded-body">
                    <div className="expanded-text">
                      <p className="expanded-details">{item.expandedContent.details}</p>

                      <div className="highlights">
                        <h4>Highlights</h4>
                        <ul>
                          {item.expandedContent.highlights.map((highlight, j) => (
                            <li key={j}>{highlight}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {(item.image || ('videoId' in item && item.videoId)) && (
                      <div className="expanded-media">
                        {item.image && (
                          <div
                            className="expanded-thumbnail"
                            onClick={(e) => {
                              e.stopPropagation()
                              setLightboxImage(item.image)
                            }}
                          >
                            <img src={item.image} alt={item.title} />
                            <span className="enlarge-hint">Click to enlarge</span>
                          </div>
                        )}

                        {'videoId' in item && item.videoId && (
                          <div className="expanded-video-small">
                            <iframe
                              src={'videoType' in item && item.videoType === 'vimeo'
                                ? `https://player.vimeo.com/video/${item.videoId}`
                                : `https://www.youtube.com/embed/${item.videoId}`}
                              title={item.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Archive Posts from Medium */}
        <section>
          <p className="section-number">04</p>
          <h2>Writing Archive</h2>
          <div className="archive-grid">
            {postsLoading ? (
              <p style={{ color: 'var(--gray)' }}>Loading posts...</p>
            ) : posts.length > 0 ? (
              posts.map((post, i) => (
                <a
                  key={i}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-item"
                >
                  <span className="title">{post.title}</span>
                  <span className="date">
                    {new Date(post.pubDate).toLocaleDateString('en-GB', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </a>
              ))
            ) : (
              <a
                href="https://medium.com/@_natw"
                target="_blank"
                rel="noopener noreferrer"
                className="archive-item"
              >
                <span className="title">View all posts on Medium →</span>
              </a>
            )}
          </div>
        </section>

      </main>

      <footer className="container">
        <p>© {new Date().getFullYear()} Nathan Waterhouse</p>
      </footer>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="lightbox"
          onClick={() => setLightboxImage(null)}
        >
          <button className="lightbox-close" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img src={lightboxImage} alt="Enlarged view" />
        </div>
      )}
    </>
  )
}
