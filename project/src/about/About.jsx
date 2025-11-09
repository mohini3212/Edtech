import { Banner } from "../pages/Banner"
import { Mentor } from "./Mentor"
import { Values } from "./Values"



export const About = () => {
  
    return (
        <>
            <Banner
                title="About  Us"
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "About Us",  }
                ]}
            />

{/*  */}
<section className="margin-top">
  <div className="container">
    <div className="row  about margin-top">
      <div className="col-md-6 ">
        <h3>In the words of the CEO himself the story behind Thinkplus</h3>
        
      </div>
      <div className="col-md-6">
        <p>
         We concluded that every student deserves undivided attention and care for this to end. Thinkplus was ideated in Room No -7224 of the hostel block in IIM Udaipur.

At Thinkplus, we bring in the right people and technology to meet the unique individual needs of every student.
        </p>
      </div>
    </div>
    <div className="margin-top  about-banner">
      <img
        src="images/about.jpeg"
        className="img-fluid"
        alt=" about-banner"
      />
    </div>
  </div>
</section>

{/*  */}
            
<Values/>
   <Mentor/>                 


        </>
    )
}