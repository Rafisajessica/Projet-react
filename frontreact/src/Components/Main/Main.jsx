import React from 'react';
import './Main.css';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { HiOutlineClipboardCheck } from 'react-icons/hi';

// Essayez avec des extensions différentes si nécessaire
import img1 from '../../assets/images/img1.jpg';
import img2 from '../../assets/images/img2.jpg';
import img3 from '../../assets/images/img3.jpg';
import img4 from '../../assets/images/img4.jpg';

const Data = [
  {
    id: 1,
    imgSrc: img1,
    destTitle: 'Nosy Be',
    location: 'Nosy Iranja',
    grade: 'CULTURAL RELAX',
    fees: 'Ar800 000',
    description: 'The epitome of romance, Bora Bora is one of the best travel destinations in the World. This place is known for its luxurious stays and adventurous activities.'
  },
  {
    id: 2,
    imgSrc: img2,
    destTitle: 'Itampolo Tulear',
    location: 'Dune Itampolo',
    grade: 'CULTURAL RELAX',
    fees: 'Ar 600 000',
    description: 'Huayna Picchu is a mountain in Peru, rising over Machu Picchu, the so-called Lost City of Incas. This place is popular among tourists.'
  },
  {
    id: 3,
    imgSrc: img3,
    destTitle: 'Ranohira',
    location: 'Isalo National Park',
    grade: 'CULTURAL RELAX',
    fees: '$500 000',
    description: 'One of the most remarkable Australian natural gifts is the Great Barrier Reef. The hallmark of this place is lavish and beauty.'
  },
  {
    id: 4,
    imgSrc: img4,
    destTitle: 'Menabe',
    location: 'Tsigny de Bemaraha',
    grade: 'CULTURAL RELAX',
    fees: '$600 000',
    description: 'According to the World Tourism Ranking, 45 Million people visit Turkey each year, and from that about 2 Million come to visit Cappadocia.'
  }
];

const Main = () => {
  return (
    <section className="main container section">
      <div className="secTitle">
        <h3 className="title">
          Most visited destinations
        </h3>
      </div>

      <div className="secContent grid">
        {
          Data.map(({id, imgSrc, destTitle, location, grade, fees, description}) => {
            return (
              <div key={id} className="singleDestination">
                <div className="imageDiv">
                  <img src={imgSrc} alt={destTitle} />
                </div>

                <div className="cardInfo">
                  <h4 className="destTitle">{destTitle}</h4>
                  <span className="continent flex">
                    <HiOutlineLocationMarker className="icon" />
                    <span className="name">{location}</span>
                  </span>

                  <div className="fees flex">
                    <div className="grade">
                      <span>{grade}<small>+1</small></span>
                    </div>
                    <div className="price">
                      <h5>{fees}</h5>
                    </div>
                  </div>

                  <div className="desc">
                    <p>{description}</p>
                  </div>

                  <button className="btn flex">
                    DETAILS <HiOutlineClipboardCheck className="icon" />
                  </button>
                </div>
              </div>
            )
          })
        }
      </div>
    </section>
  );
}

export default Main;