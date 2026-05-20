// ================================
// DONATION FORM SUBMISSION
// ================================

const form = document.getElementById("donationForm");

if(form){

    form.addEventListener("submit", async function(event){

        event.preventDefault();

        // ====================================
        // IMAGE TO BASE64
        // ====================================

        const imageFile =
        document.getElementById("foodImage")
        .files[0];

        let base64Image = "";

        if(imageFile){

            const reader = new FileReader();

            base64Image =
            await new Promise((resolve) => {

                reader.onload = () => {

                    resolve(reader.result);

                };

                reader.readAsDataURL(imageFile);

            });

        }

        // ====================================
        // COLLECT FORM DATA
        // ====================================

        const foodData = {

            foodName:
            document.querySelectorAll("input")[0].value,

            quantity:
            document.querySelectorAll("input")[1].value,

            expiryTime:
            document.querySelectorAll("input")[2].value,

            location:
            document.querySelectorAll("input")[3].value,

            description:
            document.querySelector("textarea").value,

            imageUrl: base64Image,

            requested: false,

            completed: false

        };

        try{

            // ====================================
            // AI PREDICTION API
            // ====================================

            const aiResponse =
            await fetch(
                "http://127.0.0.1:5000/predict",
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                        "application/json"
                    },

                    body: JSON.stringify({

                        expiryTime:
                        foodData.expiryTime

                    })

                }
            );

            const aiResult =
            await aiResponse.json();

            // Add prediction
            foodData.prediction =
            aiResult.prediction;


            // ====================================
            // SAVE TO SPRING BOOT
            // ====================================

            const response =
            await fetch(
                "http://localhost:8080/foods",
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify(foodData)

                }
            );

            if(response.ok){

                alert(

                    "Food Donation Added Successfully!\n\n" +

                    "AI Prediction: " +

                    aiResult.prediction

                );

                form.reset();

                // Remove preview
                const preview =
                document.getElementById(
                    "previewImage"
                );

                if(preview){

                    preview.style.display =
                    "none";

                }

            }

            else{

                alert(
                    "Failed to add food donation."
                );

            }

        }

        catch(error){

            console.error(error);

            alert(
                "AI / Backend connection error."
            );

        }

    });

}



// ================================
// FETCH FOOD LISTINGS
// ================================

const foodContainer =
document.getElementById("foodContainer");

if(foodContainer){

    async function loadFoodListings(){

        try{

            const response =
            await fetch(
                "http://localhost:8080/foods"
            );

            const foodItems =
            await response.json();

            foodContainer.innerHTML = "";


            // ====================================
            // LOOP FOODS
            // ====================================

            foodItems.forEach(food => {

                const card =
                document.createElement("div");

                card.classList.add(
                    "col-md-4",
                    "mb-4"
                );


                card.innerHTML = `

                    <div class="card shadow-lg food-card">

                        <img

                        src="${
                            food.imageUrl ||

'https://images.unsplash.com/photo-1504674900247-0877df9cc836'
                        }"

                        class="card-img-top food-image"

                        alt="Food Image">


                        <div class="card-body">

                            <h4 class="card-title">

                                ${food.foodName}

                            </h4>


                            <p>

                                <strong>Quantity:</strong>

                                ${food.quantity}

                            </p>


                            <p>

                                <strong>Location:</strong>

                                ${food.location}

                            </p>


                          <!-- GOOGLE MAP -->
<div class="mb-3">

    <iframe

    width="100%"

    height="220"

    style="
    border:0;
    border-radius:20px;"

    loading="lazy"

    allowfullscreen

    referrerpolicy=
    "no-referrer-when-downgrade"

    src=

"https://www.google.com/maps?q=${encodeURIComponent(food.location)}&output=embed">

    </iframe>

</div>


<!-- MAP BUTTON -->
<a

href=
"https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(food.location)}"

target="_blank"

class=
"btn btn-light w-100 fw-bold mb-3"

>

<i class="bi bi-geo-alt-fill me-2">
</i>

Open in Google Maps

</a>

                            <p class="text-danger">

                                <strong>Expiry:</strong>

                                ${food.expiryTime}

                            </p>


                            <p>

                                ${food.description}

                            </p>


                            <p class="fw-bold text-primary">

                                AI Prediction:

                                ${food.prediction ||
                                "Not Available"}

                            </p>


                            <p>

                                <strong>Status:</strong>

                                ${food.completed

                                    ?

                                    "Completed"

                                    :

                                    food.requested

                                    ?

                                    "Requested"

                                    :

                                    "Available"}

                            </p>


                            ${
                                food.requestedBy

                                ?

                                `

                                <div class="alert alert-success">

                                    Requested By:

                                    <strong>

                                    ${food.requestedBy}

                                    </strong>

                                </div>

                                `

                                :

                                ""

                            }


                            <button

                                class="btn btn-success w-100 request-btn"

                                ${food.requested
                                    ? "disabled"
                                    : ""}

                            >

                                ${food.requested

                                    ?

                                    "Requested Successfully"

                                    :

                                    "Request Food"}

                            </button>

                        </div>

                    </div>

                `;

                foodContainer.appendChild(card);


                // ====================================
                // REQUEST BUTTON
                // ====================================

                const requestBtn =
                card.querySelector(
                    ".request-btn"
                );


                requestBtn.addEventListener(

                    "click",

                    async () => {

                        try{

                            const user =
                            JSON.parse(

                                localStorage.getItem(
                                    "loggedInUser"
                                )

                            );

                            // Update request
                            food.requested = true;

                            food.requestedBy =
                            user.name;


                            // Save backend
                            await fetch(

                                `http://localhost:8080/foods/${food.id}`,

                                {

                                    method: "PUT",

                                    headers: {

                                        "Content-Type":
                                        "application/json"

                                    },

                                    body:
                                    JSON.stringify(food)

                                }

                            );

                            requestBtn.innerText =
                            "Requested Successfully";

                            requestBtn.disabled =
                            true;

                            location.reload();

                        }

                        catch(error){

                            console.error(error);

                            alert(
                                "Failed to request food."
                            );

                        }

                    }

                );

            });

        }

        catch(error){

            console.error(error);

            foodContainer.innerHTML = `

                <p class="text-danger text-center">

                    Failed to load food listings.

                </p>

            `;

        }

    }

    loadFoodListings();

}



// ================================
// IMAGE PREVIEW
// ================================

const foodImageInput =
document.getElementById("foodImage");

if(foodImageInput){

    foodImageInput.addEventListener(

        "change",

        function(){

            const file = this.files[0];

            if(file){

                const reader =
                new FileReader();

                reader.onload = function(e){

                    const preview =
                    document.getElementById(
                        "previewImage"
                    );

                    preview.src =
                    e.target.result;

                    preview.style.display =
                    "block";

                };

                reader.readAsDataURL(file);

            }

        }

    );

}