
import {
    FiCalendar,
} from "react-icons/fi";

import './latest-upload-style/latest-upload.css';
import image1 from './latest-upload-style/images/SGA.png';
import image2 from './latest-upload-style/images/newJersey.jpg';
import image3 from './latest-upload-style/images/cityCourt.jpg';
import image4 from './latest-upload-style/images/lamelo-cf.png';
import image5 from './latest-upload-style/images/AE.png';

const upload = [
    {
        id: 1,
        image: image1,
        icon: <FiCalendar />,
        title: "SGA NEW CYBERFACE",
        category: "Cyberfaces",
        modder: "by UN2K",
        date: "July 21, 2026",
    },
    {
        id: 2,
        image: image2,
        icon: <FiCalendar />,
        title: "New City edition Jersey's",
        category: "Jerseys",
        modder: "by UN2K",
        date: "July 21, 2026",
    },
    {
        id: 3,
        image: image4,
        icon: <FiCalendar />,
        title: "New Lamelo ball Cyberface",
        category: "Cyberface",
        modder: "by UN2K",
        date: "July 21, 2026",
    },
    {
        id: 4,
        image: image5,
        icon: <FiCalendar />,
        title: "NEW AE Cyberface",
        category: "Cyberfaces",
        modder: "by UN2K",
        date: "July 21,2026",
    },
    {
        id: 5,
        image: image3,
        icon: <FiCalendar />,
        title: "New Nba City Courts edition",
        category: "Courts",
        modder: "by UN2K",
        date: "July 21, 2026",
    },
   
];

function LatestUpload() {

    return (

        <section className="latest-upload">

            <div className="latest-upload-container">

            

                <div className="latest-header">

                    <p>JUST DROPPED</p>

                    <h2>LATEST UPLOADS</h2>

                </div>

            

                <div className="latest-categories-grid">

                    {upload.map((item) => (

                        <div
                            className="latest-category-card"
                            key={item.id}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="latest-category-info">

                                <h3>{item.title}</h3>

                                <p className="upload-category">
                                    {item.category}
                                </p>

                                <p className="upload-modder">
                                    {item.modder}
                                </p>

                                <p className="date">
                                    {item.icon}
                                    <time>{item.date}</time>
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );
}

export default LatestUpload;
