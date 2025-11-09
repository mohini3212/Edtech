// export const Values=()=>{
//     return(
//         <>
        
//         </>
//     )
// }



export const Values = () => {
    const value = [
        {
            img: "/images/value1.png",
            content: "Innovative teaching method",
            info: "At ThinkPlus, we revolutionize teaching with technology-driven classes, online quizzes, and mock tests to enhance student performance and engagement, fostering a dynamic learning environment."
            

        },
        {
            img: "/images/value2.png",
            content: "Focus on fundamentals",
            info: "At ThinkPlus, we provide personalized tools, comprehensive study material, and expert guidance to help students deeply understand the fundamental concepts and excel in exams and interviews."
            
        },
        {
            img: "/images/value3.png",
            content: "Outcome-oriented approach",
            info: "At ThinkPlus, we empower students with an outcome-oriented approach. Our structured curriculum and weekly one-on-one feedback sessions help students track their progress and ensure constant improvement.",
        

        },
        {
            img: "/images/value4.png",
            content: "Personalized attention",
            info: "At ThinkPlus, we provide personalized attention to each student through weekly one-on-one mentoring sessions, helping them overcome weaknesses and reach their full potential."
           
        },

    ];
    return (
        <>
           
            <section className=" bg-color margin-top">
                <div className="value">
                     
                    <div className=" container">
                        <div className="heading">
                        <h2>Our Values</h2>
                       </div>
                        <div className="grid grid-four-cols pt-4">
                            {value.map((curElem, index) => {
                                const { img, content, info } = curElem;
                                return (
                                    <div className="value-section" key={index}>
                                        <img src={img} alt={img} />
                                        <h5>{content}</h5>
                                        <p>{info}</p>
                                        

                                    </div>
                                )

                            })}
                        </div>

                       
                        
                    </div>
                </div>
            </section>
        </>
    )
}