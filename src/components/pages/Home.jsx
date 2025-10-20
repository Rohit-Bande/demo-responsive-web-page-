import React, { useRef } from "react";

const strengthData = [
  {
    id: 1,
    title: "Ambition",
    body: "I'm passionate about what I do, and never do things half-heartedly.",
  },
  {
    id: 2,
    title: "Precision",
    body: "I believe it's pointless to do something if you're not going to do it well. ",
  },
  {
    id: 3,
    title: "Assertive",
    body: "I'm not afraid to ask the difficult questions and have the difficult conversations.",
  },
];

const Home = () => {
  const topRef = useRef(null);
  const strengthsRef = useRef(null);
  const experienceRef = useRef(null);
  const workRef = useRef(null);

  const sections = [topRef, strengthsRef, experienceRef, workRef];

  const currentIndexRef = useRef(0);

  const handleScrollDown = () => {
    currentIndexRef.current = (currentIndexRef.current + 1) % sections.length;

    const nextSection = sections[currentIndexRef.current].current;
    if (nextSection) {
      nextSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      <div className="flex flex-col items-center">
        <div
          ref={topRef}
          className="grid lg:grid-cols-2 w-[88%] mt-5 gap-15 sm:grid-cols-1"
        >
          <div>
            <img
              src="premium_photo-1756131939171-728118fbad4a.avif"
              className="lg:h-200 w-115 sm:h-100"
              alt="img1"
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex flex-col gap-4 mb-25">
              <h1 className="text-6xl text-[#e7290d]">Julian Mack – </h1>
              <h1 className="text-6xl text-[#e7290d]">Changing the world</h1>
              <h1 className="text-6xl text-[#e7290d]">
                one headline at a time.
              </h1>
            </div>
            <p className="text-[.88rem] text-sm/6 w-[75%]">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi
              omnis repellat illum eos sed vitae accusantium in corrupti,
              laudantium mollitia suscipit blanditiis ut dicta officia unde
              molestiae consectetur quis quasi cupiditate laboriosam, non
              expedita. Amet quos repellendus tempore eos eum recusandae animi
              quaerat neque magnam ullam. Possimus ducimus commodi aliquid.
            </p>
            <div className="mt-25">
              <button className="border-1 px-7 py-4 hover:bg-gray-200 transition duration-400 ease-in-out cursor-pointer">
                Get in touch
              </button>
            </div>
          </div>
        </div>

        <div
          onClick={handleScrollDown}
          className="fixed lg:top-4 right-8 cursor-pointer transition-transform duration-500 hover:scale-110"
        >
          <img
            src="Down-Arrow-PNG-Images.png"
            alt="arrow"
            className="h-10 w-10"
          />
        </div>

        <div
          ref={strengthsRef}
          className="mt-50 mb-50 w-[80%] flex flex-col gap-10"
        >
          <h1 className="text-left text-[#e7290d]">MY STRNGHTS</h1>
          <div className="flex flex-col items-center">
            <div className="grid lg:grid-cols-3 sm:grid-cols-1 gap-15">
              {strengthData.map((item) => {
                return (
                  <div className="flex flex-col gap-8">
                    <h1 className="text-[1.6rem]">{item.title}</h1>
                    <p className="text-[.9rem]">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          ref={experienceRef}
          className="bg-[#f7f7f7] w-[100%] flex items-center flex-col py-20 pb-40"
        >
          <div className="w-[80%] grid lg:grid-cols-2 sm:grid-cols-1 gap-10">
            <div className="w-[80%] flex flex-col gap-10">
              <h1 className="text-left text-[#e7290d]">MY EXPERIENCE</h1>
              <div>
                <h1 className="text-3xl mb-10 tracking-[.1rem] leading-[2rem]">
                  Lorem ipsum @ dolor sit.
                </h1>
                <p className="mb-10">Jan 2018 - Present</p>
                <p className="text-[.9rem]">
                  I write political opinion pieces and reports on the U.S.’s
                  most recent political events. My goal was and is to bring
                  articles and news without partisan bias while offering insight
                  and analysis.
                </p>
              </div>
              <div className="mt-5">
                <h1 className="text-3xl mb-10 tracking-[.1rem] leading-[2rem]">
                  Lorem ipsum @ dolor sit amet.
                </h1>
                <p className="mb-10">Jan 2018 - Present</p>
                <p className="text-[.9rem]">
                  I write political opinion pieces and reports on the U.S.’s
                  most recent political events. My goal was and is to bring
                  articles and news without partisan bias while offering insight
                  and analysis.
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <img
                src="photo-1760808305378-9543e6508f2a.avif"
                alt="img2"
                className="h-170 w-105"
              />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-10 w-[80%] mt-40">
            <div>
              <h1 className="text-[#e7290d] mb-10">EDUCATION</h1>
              <div className="mb-14">
                <h1 className="text-3xl mb-7">Oxford University</h1>
                <p className="text-[.9rem]">MA in Journalism 1998 - 2000</p>
              </div>
              <div>
                <h1 className="text-3xl mb-7">Bath University</h1>
                <p className="text-[.9rem]">
                  BA of Sociology and Politics 1996 - 1998
                </p>
              </div>
            </div>
            <div>
              <h1 className="text-[#e7290d] mb-10">AWARDS</h1>
              <div className="mb-8">
                <h1 className="text-3xl mb-7">
                  Journalistic Investigation Excellence
                </h1>
                <p className="text-[.9rem]">
                  For an investigative piece into the history of gerrymandering
                  and its consequences.
                </p>
              </div>
              <div>
                <h1 className="text-3xl mb-7">National Media Award</h1>
                <p className="text-[.9rem]">
                  For an investigation into small government corruption.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div ref={workRef} className="w-[100%] flex justify-center mt-30 mb-40">
          <div className="w-[80%]">
            <h1 className="mb-6 text-[#e7290d]">A BIT OF MY WORK</h1>
            <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-5">
              <div className="flex flex-col gap-5">
                <img src="Group-AVLLZ95ewaTrwXJY.avif" alt="img3" />
                <h1 className="text-3xl">Fashion week coverage</h1>
                <hr />
              </div>
              <div className="flex flex-col gap-5">
                <img src="Group-mjEEgyoDOvuQLV4g.avif" alt="img4" />
                <h1 className="text-3xl">Hot rod race week coverage</h1>
                <hr />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
