import { Banner } from "../pages/Banner"




export const Course = () => {
  
    return (
        <>
            <Banner
                title="Course "
                breadcrumbs={[
                    { label: "Home", link: "/" },
                    { label: "Course ",  }
                ]}
            />

{/*  */}
                
<div className="container">
<div className="col-md-12 course">
    <img src="images/images1.png" alt="" />
</div>
</div>

        </>
    )
}