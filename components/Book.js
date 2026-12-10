"use client";

import React, { useRef, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import './Book.css';

function Book() {
  const bookRef = useRef();

  const [dimensions, setDimensions] = useState({
    width: 410,
    height: 655
  });

  useEffect(() => {
    const updateDimensions = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Book's aspect ratio (width / height) - making it less wide
      const aspect = 400 / 655; // Further reduced for better mobile display
      // Calculate max dimensions (95% of viewport width and height)
      const maxW = vw * 0.95;
      const maxH = vh * 0.95;
      let w = maxW;
      let h = w / aspect;
      if (h > maxH) {
        h = maxH;
        w = h * aspect;
      }
      // Enforce a minimum width so book never gets too skinny
      // For mobile screens, use a much smaller minimum width
      const minW = vw < 768 ? 300 : 450; // Responsive minimum width based on screen size
      if (w < minW) {
        w = minW;
        h = w / aspect;
      }
      // Re-apply height cap if needed after enforcing min width
      if (h > maxH) {
        h = maxH;
        w = h * aspect;
      }
      setDimensions({ width: Math.round(w), height: Math.round(h) });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);


  const counterHTML = `
    <div id="sfc99554ppe6762yjtmbn9eg4atd68jm81g"></div>
      <script type="text/javascript" src="https://counter1.optistats.ovh/private/counter.js?c=99554ppe6762yjtmbn9eg4atd68jm81g&down=async" async></script>
      <noscript><a href="https://www.freecounterstat.com" title="free hit counter"><img src="https://counter1.optistats.ovh/private/freecounterstat.php?c=99554ppe6762yjtmbn9eg4atd68jm81g" border="0" title="free hit counter" alt="free hit counter"></a></noscript>
     `;


  // Autoplay first reel on mount
  useEffect(() => {
    // Wait for DOM to render
    setTimeout(() => {
      const firstIframe = document.getElementById('video-0');
      if (firstIframe && !firstIframe.src) {
        firstIframe.src = firstIframe.dataset.src;
      }
      // Play first video
      if (firstIframe && firstIframe.contentWindow) {
        firstIframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'seekTo', args: [0, true] }), '*'
        );
        firstIframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*'
        );
      }
    }, 600); // Delay to ensure iframe is mounted
  }, []);

  const videoIds = [
    '-F3hK28Ho7w', 'SMCD8Wj4FQY', 'FJYIXbZ1xPY', 'UJQUPCLmktQ', 'OZa7wuItVzU', '2req7hUl7R4',
    'LYTAT8jYSic', 'CDKO2kTR7jo', 'UpKlTyu656Y', 'llVmONYEOaw', 'TX0EXLa_JUA', 'ipIyr1UtDFc',
    'mcLbC_0b1Cg', 'LUSH8jvxQJc', '5xIIUGd0j9I', 'SSICnL4riIw', '4JMlDyeGX4g', 'v9bvR7g0wr8',
    'kZia5NsJ0wI', 'Uyqsnhy-2H4', 'RogvmqYs0JU', '9fnWQ-_8lRY', 'kZ2aTVWAsbI', 'agTZ0pSrk3Q',
    '4oUJBwK8x7s', 'pEAPb6MArT4', 'E3kOtrgQMY4', 'm0U1vNhrXBc', '72ccj93yp78', 'QFL5AqN3p5A',
    '4q-06vbWNWE', 'twpATXZfuDs', '32eXJ6FtcFc', '_X-nLX1Pdck', 'og3fKOaBl6A', '5EcwNKePrsU', 'xBGNYn9lf_w',
    'sk-QMZrHHM4', 'A1bJJw-nuc0', 'IOWE28s2P4U', 'OEfe0g1xaqI', '0JKHzrqaJnw',
    'tyTG_wPDWg4','aw6tU-uspOc','8tiZJqxlq8M','nEA_IrIcXEk','mzHirbr3ShU','KxozrlCXYyk','6s7qy3caEi0','fdxzPgXIBec','swVpI5Uorx8','PaNXALVWsJQ',
    'C96qIywzB54','bBVEVF_MtC4','PgJGl5mCkKI','4ixRPZyFXvw','kR-8r5whaxY','6SgeTm40uVY','pqW9fFz_Jt8','y05UT3B_2pA','DXia19mWWk8','R-a1yseiffo'
  ];

  const reelTitles = [
    "Intro to Your AI Journey!",
    "What Is AI?",
    "AI Examples You Use Daily",
    "AI vs. Human Brains ",
    "AI's Humble Beginnings ",
    "AI Goes Through \"Winters\" & Booms",
    "The Holy Grail: Artificial General Intelligence (AGI)",
    "AI in Big Business ",
    "What's Hard About AI? ",
    "More AI Hurdles ",
    "AI Isn't Just One Thing ",
    "The Big 3 AI Areas",
    "AI That Sees! ",
    "Computer Vision Examples",
    "AI That Understands You! ",
    "NLP Examples All Around You",
    "The Core of Modern AI: Machine Learning ",
    "Learning with a Teacher ",
    "Supervised Learning Examples",
    "Finding Patterns Alone",
    "Unsupervised Learning Examples",
    "Learning by Doing ",
    "Reinforcement Learning Examples",
    "Inspired by Brains: Neural Networks ",
    "Why 'Deep' Learning? ",
    "Where Deep Learning Excels",
    "AI with a Physical Body: Robotics Intro",
    "AI Robots in Action",
    "AI Based on Rules ",
    "Where Rule-Based AI is Still Used ",
    "AI Saving Lives ",
    "AI Improving Treatment",
    "AI Protecting Your Money",
    "AI in Investing & Loans ",
    "AI Making You Buy More?",
    "AI Running the Store",
    "AI Helping Farmers ",
    "AI Automating Agriculture ",
    "AI in the Classroom ",
    "AI Assisting Educators ",
    "AI Guiding Your Commute ",
    "The Future of Getting Around",
    "Why AI Needs Rules ",
    "The Challenge of AI Bias ",
    "Real-World Examples of AI Bias ",
    "The \"Black Box\" Problem ",
    "Who's Responsible When AI Fails? ",
    "AI and Your Personal Data ",
    "Can AI Systems Be Hacked? ",
    "Building AI That Works for Everyone ",
    "The Environmental Cost of AI ",
    "Making AI Dependable ",
    "AI as a Scientific Partner ",
    "AI That Creates! ",
    "Seeing is Believing: GenAI Examples ",
    "Behind the Magic: How GenAI Works ",
    "Talking to AI ",
    "Asking AI the Right Way ",
    "What's Around the Corner? Exciting AI Trends ",
    "Shaping the Future of AI ",
    "AI and Your Job: Friend or Foe? ",
    "AI and Society: Ensuring Fairness "
     ];

  const tocPagesCount = 5;
  const videoStartPageIndex = 7;

  function goToVideoPage(reelIndex) {
    if (bookRef.current) {
      bookRef.current.pageFlip().flip(videoStartPageIndex + reelIndex);
    }
  }

  const tocPages = [
    <div key="toc1" className="page tocPage">
      <h2>Table of Contents</h2>
      <ol className="tocList">
        <li>
          <b> 1.Introduction to Artificial Intelligence</b>
          <ul>
            {[
              "Intro to Your AI Journey!",
              "What Is AI?",
              "AI Examples You Use Daily",
              "AI vs. Human Brains ",
              "AI's Humble Beginnings ",
              "AI Goes Through \"Winters\" & Booms",
              "The Holy Grail: Artificial General Intelligence (AGI)",
              "AI in Big Business ",
              "What's Hard About AI? ",
              "More AI Hurdles "
            ].map(topic => {
              const reelIdx = reelTitles.findIndex(t => t.trim() === topic.trim());
              return (
                <li key={topic.trim()}>
                  {reelIdx !== -1 ? (
                    <a
                      href="#"
                      style={{ color: "#014a99", textDecoration: "underline", cursor: "pointer" }}
                      onClick={e => { e.preventDefault(); goToVideoPage(reelIdx); }}
                    >
                      {topic}
                    </a>
                  ) : topic}
                </li>
              );
            })}
          </ul>
        </li>
      </ol>
    </div>,

    <div key="toc2" className="page tocPage">
      <h2>Table of Contents</h2>
      <ol className="tocList" start={2}>
        <li>
          <b> 2.AI Subfields and Technologies</b>
          <ul>
            {[
              "AI Isn't Just One Thing ",
              "The Big 3 AI Areas",
              "AI That Sees! ",
              "Computer Vision Examples",
              "AI That Understands You! ",
              "NLP Examples All Around You",
              "The Core of Modern AI: Machine Learning ",
              "Learning with a Teacher ",
              "Supervised Learning Examples",
              "Finding Patterns Alone",
              "Unsupervised Learning Examples",
              "Learning by Doing ",
              "Reinforcement Learning Examples",
              "Inspired by Brains: Neural Networks ",
              "Why 'Deep' Learning? ",
              "Where Deep Learning Excels",
              "AI with a Physical Body: Robotics Intro",
              "AI Robots in Action",
              "AI Based on Rules ",
              "Where Rule-Based AI is Still Used "
            ].map(topic => {
              const reelIdx = reelTitles.findIndex(t => t.trim() === topic.trim());
              return (
                <li key={topic.trim()}>
                  {reelIdx !== -1 ? (
                    <a
                      href="#"
                      style={{ color: "#014a99", textDecoration: "underline", cursor: "pointer" }}
                      onClick={e => { e.preventDefault(); goToVideoPage(reelIdx); }}
                    >
                      {topic}
                    </a>
                  ) : topic}
                </li>
              );
            })}
          </ul>
        </li>
      </ol>
    </div>,

    <div key="toc3" className="page tocPage">
      <h2>Table of Contents</h2>
      <ol className="tocList" start={3}>
        <li>
          <b> 3.Applications of AI</b>
          <ul>
            {[
              "AI Saving Lives ",
              "AI Improving Treatment ",
              "AI Protecting Your Money ",
              "AI in Investing & Loans ",
              "AI Making You Buy More? ",
              "AI Running the Store ",
              "AI Helping Farmers ",
              "AI Automating Agriculture ",
              "AI in the Classroom ",
              "AI Assisting Educators ",
              "AI Guiding Your Commute ",
              "The Future of Getting Around "
            ].map(topic => {
              const reelIdx = reelTitles.findIndex(t => t.trim() === topic.trim());
              return (
                <li key={topic.trim()}>
                  {reelIdx !== -1 ? (
                    <a
                      href="#"
                      style={{ color: "#014a99", textDecoration: "underline", cursor: "pointer" }}
                      onClick={e => { e.preventDefault(); goToVideoPage(reelIdx); }}
                    >
                      {topic}
                    </a>
                  ) : topic}
                </li>
              );
            })}
          </ul>
        </li>
      </ol>
    </div>,

    <div key="toc4" className="page tocPage">
      <h2>Table of Contents</h2>
      <ol className="tocList" start={4}>
        <li>
          <b>4. Bias and Fairness in AI Systems</b>
          <ul>
            {[
              "Why AI Needs Rules ",
              "The Challenge of AI Bias ",
              "Real-World Examples of AI Bias ",
              "The \"Black Box\" Problem ",
              "Who's Responsible When AI Fails? ",
              "AI and Your Personal Data ",
              "Can AI Systems Be Hacked? ",
              "Building AI That Works for Everyone ",
              "The Environmental Cost of AI ",
              "Making AI Dependable "
            ].map(topic => {
              const reelIdx = reelTitles.findIndex(t => t.trim() === topic.trim());
              return (
                <li key={topic.trim()}>
                  {reelIdx !== -1 ? (
                    <a
                      href="#"
                      style={{ color: "#014a99", textDecoration: "underline", cursor: "pointer" }}
                      onClick={e => { e.preventDefault(); goToVideoPage(reelIdx); }}
                    >
                      {topic}
                    </a>
                  ) : topic}
                </li>
              );
            })}
          </ul>
        </li>
      </ol>
    </div>,


    <div key="toc5" className="page tocPage">
      <h2>Table of Contents</h2>
      <ol className="tocList" start={5}>
        <li>
          <b>5. AI in Research, Generative AI & Other Issues</b>
          <ul>
            {[
              "AI as a Scientific Partner",
              "AI That Creates! ",
              "Seeing is Believing: GenAI Examples",
              "Behind the Magic: How GenAI Works ",
              "Talking to AI ",
              "Asking AI the Right Way ",
              "What's Around the Corner? Exciting AI Trends ",
              "Shaping the Future of AI ",
              "AI and Your Job: Friend or Foe? ",
              "AI and Society: Ensuring Fairness "
            ].map(topic => {
              const reelIdx = reelTitles.findIndex(t => t.trim() === topic.trim());
              return (
                <li key={topic.trim()}>
                  {reelIdx !== -1 ? (
                    <a
                      href="#"
                      style={{ color: "#014a99", textDecoration: "underline", cursor: "pointer" }}
                      onClick={e => { e.preventDefault(); goToVideoPage(reelIdx); }}
                    >
                      {topic}
                    </a>
                  ) : topic}
                </li>
              );
            })}
          </ul>
        </li>
      </ol>
    </div>
  ];

  const controlVideo = (index, action) => {
    const iframe = document.getElementById(`video-${index}`);
    if (iframe && iframe.contentWindow) {
      if (action === 'play') {
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'seekTo', args: [0, true] }), '*'
        );
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*'
        );
      } else {
        iframe.contentWindow.postMessage(
          JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'
        );
      }
    }
  };

  const handlePageFlip = (e) => {
    const newPageIndex = e.data;

    if (
      newPageIndex >= videoStartPageIndex &&
      newPageIndex < videoStartPageIndex + videoIds.length
    ) {
      const videoIndex = newPageIndex - videoStartPageIndex;
      const iframe = document.getElementById(`video-${videoIndex}`);

      // Ensure the iframe src is set before trying to play
      if (iframe && !iframe.src) {
        iframe.src = iframe.dataset.src;
      }

      // Wait a bit for iframe to load before sending play command
      setTimeout(() => {
        videoIds.forEach((_, i) => {
          if (i === videoIndex) controlVideo(i, 'play');
          else controlVideo(i, 'pause');
        });
      }, 400);
    } else {
      videoIds.forEach((_, i) => controlVideo(i, 'pause'));
    }
  };


  return (
    <div
      className="book-outer-wrapper"
    >
      <div className="book-container" style={{ position: 'relative' }}>
        <HTMLFlipBook
          ref={bookRef}
          width={dimensions.width}
          height={dimensions.height}
          showCover={true}
          onFlip={handlePageFlip}
        >


          <div className="coverPage page">
            <img className="coverWallpaper" src="/wallpaper.png" alt="Background wallpaper" />
            <div className="coverOverlay">
              <img className="genAiLogo" src="/logo1.png" alt="Gen AI College Logo" />
              <h1 className="coverHeading">Fundamentals of AI</h1>
              <div className="coverSubtitle">Not a realbook, it's a reelbook</div>
            </div>
            <div className="coverSupportBottomLeft">
              Supported by <img className="pearsonInlineLogo" src="/pearson.jpeg" alt="Pearson Logo" />
            </div>
          </div>

          <div className="page acknowledgementPage">
            <h2>TEAM BEHIND THE BOOK</h2>
            <ol className="teamList">
              {[
                'Archita Dasgupta',
                'Chandrashekhar Lall Chaudhury',
                'Kinshuk Ganguly',
                'Rajashik Datta',
                'Sagnik Rahman',
                'Sanjan Baitalik',
                'Sanket Ghosh',
                'Suhita Kar',
                'Sujaan Bhattacharyya',
                'Syed Sayan'
              ].map((name, idx) => (
                <li key={`member-${idx}`}>{name}</li>
              ))}
            </ol>
            <p className="guidanceLine">
              Under the guidance of <b>Prof. Dr. Amit Kumar Das</b>
            </p>
          </div>


          {tocPages}

          {/* Video Pages (Lazy Loaded) */}
          {videoIds.map((id, i) => (
            <div className="page videoPage" key={i}>
              <div className="topBar">
                <h3>{reelTitles[i]}</h3>
              </div>
              <div className="videoClickArea">
                <iframe
                  className="reelVideo"
                  id={`video-${i}`}
                  data-src={`https://www.youtube.com/embed/${id}?enablejsapi=1&rel=0&modestbranding=1&controls=1`}
                  title={reelTitles[i]}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  frameBorder="0"
                ></iframe>
              </div>
            </div>
          ))}

          <div className="page thankYouPage">
            <h2>Thank You</h2>
          </div>
        </HTMLFlipBook>

        <button
          className="floatingHomeBtn"
          onClick={() => bookRef.current && bookRef.current.pageFlip().flip(0)}
          title="Return to Cover"
        >
          🏠
        </button>
        <div className="freecounterStat" dangerouslySetInnerHTML={{ __html: counterHTML }} />

      </div>
    </div>
  );
}

export default Book;
