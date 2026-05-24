import { Star } from "lucide-react";

export default function StudentStories() {
  return (
    <section className="bg-gray-100 py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-[2px] bg-primary"></div>
          <span className="text-primary font-black uppercase text-[10px] tracking-[0.2em]">
            STUDENT STORIES
          </span>
        </div>

        <h2 className="text-[35px] md:text-[45px] font-black leading-[1] mb-10">
          They were nervous. <br />
          Now they <span className="text-primary">lead meetings.</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Left Large Card */}
          <div className="md:col-span-2 bg-primary text-white rounded-3xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="white" stroke="white" />
                ))}
              </div>

              <p className="text-lg md:text-xl leading-relaxed mb-8">
                “Mujhe pehle English mein baat karne se itna darr lagta tha ki
                main meetings mein chup rehta tha. Ostello ke 3 mahine ke baad?
                Main aaj client calls lead karta hoon. Yeh sirf English nahi —
                meri poori personality badal gayi.”
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                👨‍💻
              </div>
              <div>
                <p className="font-semibold">Rohit Yadav</p>
                <p className="text-sm opacity-90">
                  Software Engineer, Lucknow → Now leads international client
                  calls
                </p>
              </div>
            </div>
          </div>

          {/* Right Cards */}
          <div className="flex flex-col gap-6">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-light-gray">
              <div className="flex gap-1 mb-3 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 mb-4">
                “Iam really enjoying ostello english!🙂💯The app interactive
                lessons and real life conversation have helped me to boost my
                confidence in english. The topics are relevant and
                interesting.would love to c more advanced level and topics,but
                overall,it's a great aap to improving spoken English"!”
              </p>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
                  👩
                </div>
                <div>
                  <p className="font-semibold text-sm">Munshi Nadeem </p>
                  <p className="text-xs text-gray-500">
                    Preparing for Govt. Exam · Jodhpur, Rajasthan
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-light-gray">
              <div className="flex gap-1 mb-3 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-700 mb-4">
                “The free trial convinced me the same day. Anjali understood
                exactly where I was struggling.”
              </p>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">
                  👩‍🎓
                </div>
                <div>
                  <p className="font-semibold text-sm">Meera Nair</p>
                  <p className="text-xs text-gray-500">MBA Student · Kochi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
