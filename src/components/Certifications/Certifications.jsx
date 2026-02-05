import React from 'react';
import imagesearchLogo from '../../assets/work_logo/image_search.png'; // Reusing an existing logo as placeholder

const Certifications = () => {
    const certifications = [
        {
            id: 0,
            title: "Web Development Certification",
            issuer: "Edtech APS Studio Private Limited",
            desc: "Completed hands-on training in frontend web development technologies. Worked on real-world UI projects and development workflows.",
            img: imagesearchLogo, // Placeholder
            link: "#" // Placeholder
        }
    ];

    return (
        <div id="certifications" className="p-10 md:p-24 text-white">
            <h1 className="text-2xl md:text-4xl text-white font-bold mb-10">
                Certifications
            </h1>
            <div className="flex flex-wrap justify-center gap-8">
                {certifications.map((cert) => (
                    <div
                        key={cert.id}
                        className="flex flex-col md:flex-row gap-6 bg-[#1a0b2e] p-6 rounded-3xl shadow-lg border border-[#2b1b40] transform hover:-translate-y-2 transition-all duration-300 w-full md:w-[80%]"
                    >
                        <img
                            src={cert.img}
                            alt={cert.title}
                            className="w-full md:w-32 h-32 object-cover rounded-xl border-2 border-[#8245ec]"
                        />
                        <div className="flex flex-col justify-center">
                            <h2 className="text-xl md:text-2xl font-bold text-[#f5f5f5] mb-2">{cert.title}</h2>
                            <p className="text-[#a1a1a1] font-semibold mb-2">{cert.issuer}</p>
                            <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-4">
                                {cert.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Certifications;
