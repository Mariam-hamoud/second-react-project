import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16 ">
        <img src={assets.img14} className="w-full md:max-w-[450px]" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi
            voluptatem amet atque reprehenderit nihil, deleniti ducimus corporis
            itaque vitae corrupti ut ex. Illo modi architecto fugiat eveniet
            aut, voluptates quibusdam?
          </p>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Laudantium, explicabo dolore, illo temporibus ipsum laboriosam
            voluptas fugiat ipsa officia maxime labore voluptatem repellendus
            esse facilis quod incidunt provident veritatis repellat !
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            Our Mission at Forever is to ompower with choice ,convenience ,and
            confidnce. we're dedicate to providing a seamless shoping experience
            that ex
          </p>
        </div>
      </div>
      <div className="text-4xl py-4">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit
            autem sequi, praesentium totam earum recusandae blanditiis hic
            laboriosam, voluptatibus ratione veritatis vel error quas, amet
            provident. Nisi fugiat aliquam exercitationem?
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className='txt-gray-600'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit
            autem sequi, praesentium totam earum recusandae blanditiis hic
            laboriosam, voluptatibus ratione veritatis vel error quas, amet
            provident. Nisi fugiat aliquam exercitationem?
          </p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exception Customer Service:</b>
          <p className='txt-gray-600'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Suscipit
            autem sequi, praesentium totam earum recusandae blanditiis hic
            laboriosam, voluptatibus ratione veritatis vel error quas, amet
            provident. Nisi fugiat aliquam exercitationem?
          </p>
        </div>
      </div>

      <NewsLetterBox />
    </div>
  );
};

export default About;
