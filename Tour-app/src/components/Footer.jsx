import './Footer.css'

export default function Footer(){
    return (
        <>
        <div className="footer">
            <div className="top">
                <div>
                <h1>Trippy</h1>
                <p>Choose your favourite destination</p>
                </div>
                <div>
                    <a href="/"><i className='fa-brands fa-facebook-square'></i></a>
                     <a href="/"><i className='fa-brands fa-instagram-square'></i></a>
                      <a href="/"><i className='fa-brands fa-twitter-square'></i></a>
                       <a href="/"><i className='fa-brands fa-behance-square'></i></a>
                </div>
           
            </div>
            <div className="bottom">
              <div>
                <h4>Projects</h4>
                 <a href="/">Change Log</a>
                 <a href="/">Status</a>
                 <a href="/">Lisence</a>
                 <a href="/">All Versions</a>
              </div>

              <div>
                <h4>Community</h4>
                 <a href="/">Github</a>
                 <a href="/">Issues</a>
                 <a href="/">Projects</a>
                 <a href="/">Twitter</a>
                 <a href="/"></a>
              </div>

              <div>
                <h4>Help</h4>
                 <a href="/">Support</a>
                 <a href="/">Troubleshooting</a>
                 <a href="/">Contact Us</a>
              </div>

              <div>
                <h4>Others</h4>
                 <a href="/">Terms of Services</a>
                 <a href="/">Privacy Policy</a>
                 <a href="/">Lisence</a>
               
              </div>
            </div>
        </div>
        </>
    )
}