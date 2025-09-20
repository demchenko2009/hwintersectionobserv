const imgObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entrys => {



    if (entrys.isIntersecting) {
      const img = entrys.target;
      img.src = img.dataset.src; 
      img.onload = () => img.classList.add("loaded"); 
      observer.unobserve(img);
    }


    
  });
}, { rootMargin: "100px" });

document.querySelectorAll("img[data-src]").forEach(img => imgObserver.observe(img));