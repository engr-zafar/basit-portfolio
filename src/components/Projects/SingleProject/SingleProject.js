import React, { useState } from 'react';
import Fade from 'react-reveal/Fade';

import placeholder from '../../../assets/png/placeholder.png';
import './SingleProject.css';

function SingleProject({ id, name, desc, tags, code, demo, image, theme }) {
    // Support both a single image and an array of images
    const imagesArray = Array.isArray(image) ? image : [image];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showDesc, setShowDesc] = useState(false);

    const goPrev = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) =>
            prev === 0 ? imagesArray.length - 1 : prev - 1
        );
    };

    const goNext = (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) =>
            prev === imagesArray.length - 1 ? 0 : prev + 1
        );
    };

    const currentImage = imagesArray[currentIndex] || placeholder;

    return (
        <Fade bottom>
            <div
                key={id}
                className={`singleProject ${showDesc ? 'singleProject--showDesc' : ''}`}
                style={{ backgroundColor: theme.primary400 }}
            >
                <div className='projectContent'>
                    <h2
                        id={name.replace(' ', '-').toLowerCase()}
                        style={{ color: theme.tertiary }}
                    >
                        {name}
                    </h2>

                    <div className="projectImageSlider" 
                             onClick={(e) => e.stopPropagation()}
                             onTouchStart={(e) => e.stopPropagation()}
                             onTouchMove={(e) => e.stopPropagation()}
                              onTouchEnd={(e) => e.stopPropagation()}>
                        {!showDesc && (
                            <button
                                type="button"
                                className="projectImageSlider-btn projectImageSlider-btn-prev"
                                onClick={goPrev}
                                aria-label="Previous image"
                            >
                                ‹
                            </button>
                        )}

                        <img
                             src={currentImage || placeholder}
                             alt={name}
                             style={{ borderRadius: '10px' }}
                             draggable={false}
                             onClick={(e) => e.stopPropagation()}
                             onTouchStart={(e) => e.stopPropagation()}
                        />

                        {!showDesc && (
                            <button
                                type="button"
                                className="projectImageSlider-btn projectImageSlider-btn-next"
                                onClick={goNext}
                                aria-label="Next image"
                            >
                                ›
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        className="projectDescBtn"
                        onClick={(e) => {
                            e.stopPropagation();
                            setShowDesc((prev) => !prev);
                        }}
                    >
                        {showDesc ? 'Hide details' : 'View details'}
                    </button>
                </div>

                <p
                    className={`project--desc ${showDesc ? 'project--desc--visible' : ''}`}
                    style={{
                        background: theme.secondary,
                        color: theme.tertiary,
                    }}
                >
                    {desc}
                </p>
            </div>
        </Fade>
    );
}

export default SingleProject;
