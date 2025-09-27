function toggleMenu() {
  const nav = document.querySelector(".nav_menu");
  const hamburger = document.querySelector(".hamburger h2");
  const isVisible = nav.style.display === "flex";

  if (isVisible) {
    nav.style.display = "none";
    hamburger.innerText = "☰";
  } else {
    nav.style.display = "flex";
    hamburger.innerText = "X";
    hamburger.style.fontSize = "30px";
  }
 }



let imagesToShow = [
    {
      src:"assests/sec5_img6.png",
      description: "City Tours",
    },
    {
      src: "assests/sec5_img5.png",
      description: "Cruises",
    },
    {
      src: "assests/sec5_img4.png",
      description: "Beach Tours",
    },
    {
      src: "assests/sec5_img3.png",
      description: "Hiking",
    },
    { src: "assests/sec5_img2.png", 
        description: "Food"
    },
        
    {
      src: "assests/sec5_img1.png",
      description: "Beach Tours",
    },
    {
      src: "assests/sec5_img1.png",
      description: "Hiking",
    },

    {
      src: "assests/sec5_img2.png",
      description: "City Tours",
    },
    {
        src: "assests/sec1_img3.png",
        description: "Beach Tours",
      },
    {
      src: "assests/sec5_img4.png",
      description: "Cruises",
    },
    {
      src: "assests/sec5_img5.png",
      description: "Beach Tours",
    },
    {
      src: "assests/sec5_img6.png",
      description: "Hiking",
    },
  ];
  
  let currentIndex = 0;
  const imagesPerClick = 6;
  
  document.getElementById("seeAllButton").addEventListener("click", () => {
  const container = document.getElementById("load-More-Container");
  
    for (let i = 0; i < imagesPerClick; i++) {
      if (currentIndex >= imagesToShow.length)break;
        
      
      const imageContainer = document.createElement("div");
      imageContainer.className = "image-container";
  
      const img = document.createElement("img");
      img.src = imagesToShow[currentIndex].src;
      imageContainer.appendChild(img);
  
      const paragraph = document.createElement("p");
      paragraph.textContent = imagesToShow[currentIndex].description;
      imageContainer.appendChild(paragraph);
  
      container.appendChild(imageContainer);
  
      currentIndex++;
      
    }
  
});

// ticket booking

document
  .querySelector("#openBookingForm")
  .addEventListener("click", function () {
    console.log("hello");
    document.getElementById("bookingFormModal").classList.remove("hidden");
  });

document.getElementById("closeModal").addEventListener("click", function () {
  document.getElementById("bookingFormModal").classList.add("hidden");
  document.getElementById("confirmationMessage").classList.add("hidden");
  document.getElementById("bookingForm").reset();
  
});

document
  .getElementById("bookingForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const destination = document.getElementById("destination").value;
    const date = document.getElementById("date").value;
    const tickets = document.getElementById("tickets").value;

    const bookingDetails = `
    <strong>Name:</strong> ${name}<br>
    <strong>Email:</strong> ${email}<br>
    <strong>Destination:</strong> ${destination}<br>
    <strong>Date of Travel:</strong> ${date}<br>
    <strong>Number of Tickets:</strong> ${tickets}
  `;

    document.getElementById("bookingDetails").innerHTML = bookingDetails;
    document.getElementById("confirmationMessage").classList.remove("hidden");
    alert("Successfully booked the ticket!");
  });



  // popup section 

  let preveiwContainer = document.querySelector('.products-preview');
let previewBox = preveiwContainer.querySelectorAll('.preview');
 
document.querySelectorAll('.sec9_image_containers .sec9_img_with_content').forEach(product => {
    product.onclick = () => {
        preveiwContainer.style.display = 'flex';
        let name = product.getAttribute('data-name');
        previewBox.forEach(preview => {
            let target = preview.getAttribute('data-target');
            if (name == target) {
                preview.classList.add('active');
            }
        });
    };
});
 
previewBox.forEach(close => {
    close.querySelector('.fa-times').onclick = () => {
        close.classList.remove('active');
        preveiwContainer.style.display = 'none';
    };
});












