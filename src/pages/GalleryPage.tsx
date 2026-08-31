import React, { useEffect } from 'react';
import { DraggableContainer, GridBody, GridItem } from '../components/DraggableGrid';

// Placeholder items — replace with your own image links
const items = [
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250765/DSC_0242_gevs6l.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250759/DSC_0253_nucmee.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250757/DSC_0262_dtdemn.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250743/DSC_0376_vbnvlj.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250741/DSC_0385_thm5mz.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250755/DSC_0277_ob6kn5.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250753/DSC_0288_lghgyg.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250764/DSC_0243_pevqzc.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250761/DSC_0250_nh5djv.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250760/DSC_0251_f7bzfz.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250759/DSC_0257_ftwtbu.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250756/DSC_0270_jzqlcr.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250752/DSC_0295_ltmgr5.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250750/DSC_0319_djmrow.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250749/DSC_0328_ccunu8.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250747/DSC_0354_bvfz55.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250743/DSC_0376_vbnvlj.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250740/DSC_0386_oeh5na.jpg",
  "https://res.cloudinary.com/dvx9uesjl/image/upload/v1783250740/DSC_0388_ydgyxb.jpg"
];

const GalleryPage: React.FC = () => {
  // Lock page scroll while on gallery — the canvas handles its own navigation
  useEffect(() => {
    document.body.classList.add('gallery-page');
    return () => document.body.classList.remove('gallery-page');
  }, []);
  return (
    /**
     * fixed inset-0 + pt for navbar height = full screen canvas starting
     * exactly below the fixed navbar, with no scroll bars on the page.
     */
    <div
      className="fixed inset-0 bg-slate-50 dark:bg-[#050d1a]"
      style={{ paddingTop: 'var(--navbar-height, 90px)' }}
    >
      <div className="w-full h-full">
        <DraggableContainer variant="polaroid">
          <GridBody>
            {items.map((src, i) => (
              <GridItem key={i}>
                <img
                  src={src}
                  className="w-full h-full object-cover"
                  alt={`Gallery ${i + 1}`}
                  draggable={false}
                />
              </GridItem>
            ))}
          </GridBody>
        </DraggableContainer>
      </div>
    </div>
  );
};

export default GalleryPage;