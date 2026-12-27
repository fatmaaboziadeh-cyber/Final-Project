/* =========================================
   1. أسماء المطاعم
========================================= */

const restaurantNames = {
    chef: "مطعم الشيف وريف",
    ahmed: "مطعم أحمد علي",
    taboon: "مطعم الطابون",
    altaj: "مطعم التاج"
};


/* =========================================
   2. شعارات المطاعم
========================================= */

const restaurantLogos = {
    chef: "image/chef-warif.png",
    ahmed: "image/ahmed-ali.png",
    taboon: "image/taboon.png",
    altaj: "image/altaj.png"
};


/* =========================================
   3. بيانات وجبات المطاعم
========================================= */

const restaurantMeals = {

    // مطعم الشيف وريف
    chef: [
        {
            name: "شاورما سوري",
            description: "شاورما دجاج سورية مع الثومية والمخللات.",
            price: 30,
            image: "image/Syrian Chicken Shawarma.jpeg"
        },
        {
            name: "بروستد سوري",
            description: "دجاج مقرمش مع البطاطا والصوص.",
            price: 25,
            image: "image/Syrian Broasted Chicken.jpeg"
        },
        {
            name: "كباب حلبي",
            description: "كباب حلبي مشوي مع المقبلات.",
            price: 30,
            image: "image/Aleppo Kebab.jpeg"
        },
        {
            name: "كنافة سورية",
            description: "كنافة ساخنة بطعم شرقي لذيذ.",
            price: 25,
            image: "image/Syrian Kunafa.jpeg"
        },
        {
            name: "كريب شوكولاتة",
            description: "كريب محشو بالشوكولاتة.",
            price: 35,
            image: "image/Chocolate Crepe.jpeg"
        },
        {
            name: "عصير مانجو طبيعي",
            description: "عصير مانجو طازج ومنعش.",
            price: 10,
            image: "image/Fresh Mango Juice.jpeg"
        }
    ],

    // مطعم أحمد علي
    ahmed: [
        {
            name: "منسف بلدي",
            description: "منسف تقليدي مع الأرز واللحم والجميد.",
            price: 50,
            image: "image/Traditional Mansaf.jpeg"
        },
        {
            name: "مسخّن فلسطيني",
            description: "خبز طابون مع الدجاج والبصل والسماق.",
            price: 10,
            image: "image/Palestinian Musakhan.jpeg"
        },
        {
            name: "مقلوبة دجاج",
            description: "مقلوبة فلسطينية بالدجاج والخضار.",
            price: 40,
            image: "image/Chicken Maqluba.jpeg"
        },
        {
            name: "كنافة نابلسية",
            description: "كنافة نابلسية بالجبنة والقطر.",
            price: 35,
            image: "image/Nabulsi Kunafa.jpeg"
        },
        {
            name: "أرز بالحليب",
            description: "حلوى الأرز بالحليب بطعم مميز.",
            price: 25,
            image: "image/Rice Pudding.jpeg"
        },
        {
            name: "عصير فراولة",
            description: "عصير فراولة طبيعي ومنعش.",
            price: 15,
            image: "image/Fresh Strawberry Juice.jpeg"
        }
    ],

    // مطعم الطابون
    taboon: [
        {
            name: "بيتزا خضار",
            description: "بيتزا بالخضار الطازجة والجبنة.",
            price: 15,
            image: "image/Vegetable Pizza.jpeg"
        },
        {
            name: "بيتزا دجاج",
            description: "بيتزا بالدجاج والجبنة والصوص.",
            price: 35,
            image: "image/Chicken Pizza.jpeg"
        },
        {
            name: "بيتزا بيبروني",
            description: "بيتزا بالبيبروني والجبنة.",
            price: 30,
            image: "image/Pepperoni Pizza.jpeg"
        },
        {
            name: "منقوشة جبنة",
            description: "منقوشة طازجة بالجبنة.",
            price: 25,
            image: "image/Cheese Manakish.jpeg"
        },
        {
            name: "وافل بالشوكولاتة",
            description: "وافل طازج مع الشوكولاتة.",
            price: 15,
            image: "image/Chocolate Waffles.jpeg"
        },
        {
            name: "عصير برتقال طبيعي",
            description: "عصير برتقال طازج ومنعش.",
            price: 10,
            image: "image/Fresh Orange Juice.jpeg"
        }
    ],

    // مطعم التاج
    altaj: [
        {
            name: "برجر كلاسيك",
            description: "برجر لحم مع الخس والطماطم والجبنة.",
            price: 20,
            image: "image/Classic Burger.jpeg"
        },
        {
            name: "دبل تشيز برجر",
            description: "برجر مزدوج مع طبقتين من الجبنة.",
            price: 50,
            image: "image/Double Cheeseburger.jpeg"
        },
        {
            name: "ساندويش دجاج كريسبي",
            description: "ساندويش دجاج مقرمش مع الصوص.",
            price: 30,
            image: "image/Crispy Chicken Sandwich.jpeg"
        },
        {
            name: "كيك شوكولاتة",
            description: "كيك شوكولاتة غني ولذيذ.",
            price: 35,
            image: "image/Chocolate Cake.jpeg"
        },
        {
            name: "آيس كريم",
            description: "آيس كريم بارد ولذيذ.",
            price: 25,
            image: "image/Ice Cream.jpeg"
        },
        {
            name: "عصير ليمون بالنعناع",
            description: "ليمون طازج مع النعناع.",
            price: 15,
            image: "image/Lemon Mint Juice.jpeg"
        }
    ]

};


/* =========================================
   4. عناصر صفحة قائمة الطعام
========================================= */

const restaurantSelect =
    document.getElementById("restaurantSelect");

const menuGrid =
    document.getElementById("menuGrid");

const noMeals =
    document.getElementById("noMeals");


/* =========================================
   5. إظهار شعار المطعم
========================================= */

function displayRestaurantLogo(restaurantKey) {

    const logoContainer =
        document.getElementById("restaurantLogo");

    const logoImage =
        document.getElementById("selectedRestaurantLogo");

    if (!logoContainer || !logoImage) {
        return;
    }

    if (
        restaurantKey === "all" ||
        !restaurantLogos[restaurantKey]
    ) {

        logoContainer.hidden = true;
        return;

    }

    logoImage.src = restaurantLogos[restaurantKey];

    logoImage.alt = "شعار " + restaurantNames[restaurantKey];

    logoContainer.hidden = false;

    logoImage.onerror = function () {

        console.error(
            "تعذر تحميل شعار المطعم:",
            logoImage.src
        );

    };

}


/* =========================================
   6. إنشاء بطاقة الوجبة
========================================= */

function createMealCard(meal, restaurantKey) {

    const card = document.createElement("article");

    card.className = "menu-card";

    // صورة الوجبة
    const image = document.createElement("img");

    image.src = meal.image;

    image.alt = meal.name;

    image.onerror = function () {

        console.error(
            "الصورة غير موجودة:",
            meal.image
        );

    };

    // معلومات الوجبة
    const info = document.createElement("div");

    info.className = "menu-info";

    // اسم الوجبة
    const name = document.createElement("h3");

    name.textContent = meal.name;

    // وصف الوجبة
    const description = document.createElement("p");

    description.textContent = meal.description;

    // اسم المطعم
    const restaurant = document.createElement("p");

    restaurant.className = "restaurant-name";

    restaurant.textContent = restaurantNames[restaurantKey];

    // السعر
    const price = document.createElement("span");

    price.className = "menu-price";

    price.textContent = "$" + meal.price.toFixed(2);

    // زر الإضافة إلى السلة
    const button = document.createElement("button");

    button.type = "button";

    button.className = "btn add-meal-btn";

    button.textContent = "أضف إلى السلة";

    button.addEventListener("click", function () {

        addMealToCart(meal, restaurantKey);

    });

    // تجميع العناصر
    info.appendChild(name);

    info.appendChild(description);

    info.appendChild(restaurant);

    info.appendChild(price);

    info.appendChild(button);

    card.appendChild(image);

    card.appendChild(info);

    return card;

}


/* =========================================
   7. عرض وجبات المطعم المختار
========================================= */

function displayMeals(restaurantKey) {

    if (!menuGrid) {
        return;
    }

    menuGrid.innerHTML = "";

    let mealsCount = 0;

    // عرض جميع الوجبات
    if (restaurantKey === "all") {

        Object.keys(restaurantMeals).forEach(function (key) {

            restaurantMeals[key].forEach(function (meal) {

                menuGrid.appendChild(
                    createMealCard(meal, key)
                );

                mealsCount++;

            });

        });

    }

    // عرض وجبات مطعم واحد
    else if (restaurantMeals[restaurantKey]) {

        restaurantMeals[restaurantKey].forEach(function (meal) {

            menuGrid.appendChild(
                createMealCard(meal, restaurantKey)
            );

            mealsCount++;

        });

    }

    // إظهار أو إخفاء رسالة عدم وجود وجبات
    if (noMeals) {

        noMeals.hidden = mealsCount > 0;

    }

}


/* =========================================
   8. تغيير المطعم المختار
========================================= */

if (restaurantSelect) {

    restaurantSelect.addEventListener("change", function () {

        const selectedRestaurant = this.value;

        displayRestaurantLogo(selectedRestaurant);

        displayMeals(selectedRestaurant);

    });

    // قراءة المطعم من الرابط
    const urlParams =
        new URLSearchParams(window.location.search);

    const restaurantFromUrl =
        urlParams.get("restaurant");

    // اختيار المطعم القادم من صفحة المطاعم
    if (
        restaurantFromUrl &&
        restaurantMeals[restaurantFromUrl]
    ) {

        restaurantSelect.value = restaurantFromUrl;

        displayRestaurantLogo(restaurantFromUrl);

        displayMeals(restaurantFromUrl);

    }

}


/* =========================================
   9. تشغيل أزرار الوجبات المقترحة
========================================= */

const featuredMealsContainer =
    document.getElementById("featuredMeals");

if (featuredMealsContainer) {

    featuredMealsContainer.addEventListener("click", function (event) {

        const button = event.target.closest(".add-meal-btn");

        if (!button) {
            return;
        }

        const mealName = button.dataset.name;

        const restaurantName = button.dataset.restaurant;

        // معرفة رمز المطعم
        const restaurantKey =
            Object.keys(restaurantNames).find(function (key) {

                return restaurantNames[key] === restaurantName;

            });

        if (!restaurantKey) {
            return;
        }

        // البحث عن الوجبة
        const meal =
            restaurantMeals[restaurantKey].find(function (item) {

                return item.name === mealName;

            });

        if (meal) {

            addMealToCart(meal, restaurantKey);

        }

    });

}


/* =========================================
   10. قراءة السلة
========================================= */

function getCart() {

    try {

        const cart = JSON.parse(
            localStorage.getItem("cart")
        );

        return Array.isArray(cart) ? cart : [];

    } catch (error) {

        return [];

    }

}


/* =========================================
   11. حفظ السلة
========================================= */

function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


/* =========================================
   12. إضافة وجبة إلى السلة
========================================= */

function addMealToCart(meal, restaurantKey) {

    let cart = getCart();

    // التأكد من عدم تكرار الوجبة لنفس المطعم
    const existingItem = cart.find(function (item) {

        return (
            item.name === meal.name &&
            item.restaurantKey === restaurantKey
        );

    });

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            name: meal.name,

            description: meal.description,

            price: meal.price,

            image: meal.image,

            restaurant: restaurantNames[restaurantKey],

            restaurantKey: restaurantKey,

            quantity: 1

        });

    }

    saveCart(cart);

    displayCart();

    alert(
        "تمت إضافة " + meal.name + " إلى السلة بنجاح."
    );

}


/* =========================================
   13. عرض السلة
========================================= */

function displayCart() {

    const cartContainer =
        document.getElementById("cartItems") ||
        document.getElementById("cartItemsContainer");

    const cartTotal =
        document.getElementById("cartTotal");

    const cartCount =
        document.getElementById("cartCount");

    const cart = getCart();

    let total = 0;

    let count = 0;

    cart.forEach(function (item) {

        total += Number(item.price) * Number(item.quantity);

        count += Number(item.quantity);

    });

    if (cartCount) {

        cartCount.textContent = count;

    }

    if (cartTotal) {

        cartTotal.textContent =
            "$" + total.toFixed(2);

    }

    if (!cartContainer) {
        return;
    }

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML =
            "<p>السلة فارغة حالياً.</p>";

        return;

    }

    cart.forEach(function (item, index) {

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        // صورة الوجبة
        const image = document.createElement("img");

        image.src = item.image || "";

        image.alt = item.name;

        // تفاصيل الوجبة
        const details = document.createElement("div");

        const name = document.createElement("h3");

        name.textContent = item.name;

        const restaurant = document.createElement("p");

        restaurant.textContent = item.restaurant || "";

        const price = document.createElement("p");

        price.textContent =
            "$" + Number(item.price).toFixed(2);

        const quantity = document.createElement("span");

        quantity.textContent =
            "الكمية: " + item.quantity;

        // زر زيادة الكمية
        const increase = document.createElement("button");

        increase.type = "button";

        increase.textContent = "+";

        increase.addEventListener("click", function () {

            changeQuantity(index, 1);

        });

        // زر تقليل الكمية
        const decrease = document.createElement("button");

        decrease.type = "button";

        decrease.textContent = "-";

        decrease.addEventListener("click", function () {

            changeQuantity(index, -1);

        });

        // زر الحذف
        const remove = document.createElement("button");

        remove.type = "button";

        remove.textContent = "حذف";

        remove.addEventListener("click", function () {

            removeCartItem(index);

        });

        // تجميع التفاصيل
        details.appendChild(name);

        details.appendChild(restaurant);

        details.appendChild(price);

        details.appendChild(quantity);

        details.appendChild(increase);

        details.appendChild(decrease);

        details.appendChild(remove);

        itemElement.appendChild(image);

        itemElement.appendChild(details);

        cartContainer.appendChild(itemElement);

    });

}


/* =========================================
   14. زيادة وتقليل الكمية
========================================= */

function changeQuantity(index, amount) {

    let cart = getCart();

    if (!cart[index]) {
        return;
    }

    cart[index].quantity += amount;

    // حذف الوجبة إذا أصبحت الكمية صفراً
    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart(cart);

    displayCart();

}


/* =========================================
   15. حذف وجبة من السلة
========================================= */

function removeCartItem(index) {

    let cart = getCart();

    if (!cart[index]) {
        return;
    }

    cart.splice(index, 1);

    saveCart(cart);

    displayCart();

}


/* =========================================
   16. قراءة سجل الطلبات
========================================= */

function getOrders() {

    try {

        const orders = JSON.parse(
            localStorage.getItem("altareeq_orders")
        );

        return Array.isArray(orders) ? orders : [];

    } catch (error) {

        return [];

    }

}


/* =========================================
   17. حفظ سجل الطلبات
========================================= */

function saveOrders(orders) {

    localStorage.setItem(
        "altareeq_orders",
        JSON.stringify(orders)
    );

}


/* =========================================
   18. عرض سجل الطلبات
========================================= */

function displayOrderHistory() {

    const ordersTableBody =
        document.getElementById("ordersTableBody");

    if (!ordersTableBody) {
        return;
    }

    const orders = getOrders();

    ordersTableBody.innerHTML = "";

    if (orders.length === 0) {

        ordersTableBody.innerHTML =
            '<tr><td colspan="5">لا توجد طلبات سابقة حالياً.</td></tr>';

        return;

    }

    orders.forEach(function (order, index) {

        const row = document.createElement("tr");

        // رقم الطلب
        const orderNumber = document.createElement("td");

        orderNumber.textContent =
            order.id || index + 1;

        // اسم العميل
        const customer = document.createElement("td");

        customer.textContent =
            order.customerName || "";

        // تفاصيل الطلب
        const details = document.createElement("td");

        if (Array.isArray(order.items)) {

            details.textContent =
                order.items.map(function (item) {

                    return item.name + " × " + item.quantity;

                }).join("، ");

        }

        // الإجمالي
        const total = document.createElement("td");

        total.textContent =
            "$" + Number(order.total || 0).toFixed(2);

        // حالة الطلب
        const status = document.createElement("td");

        status.textContent =
            order.status || "تم استلام الطلب";

        // إضافة الخلايا إلى الصف
        row.appendChild(orderNumber);

        row.appendChild(customer);

        row.appendChild(details);

        row.appendChild(total);

        row.appendChild(status);

        ordersTableBody.appendChild(row);

    });

}


/* =========================================
   19. تأكيد الطلب والتحقق من الهاتف
========================================= */

const checkoutForm =
    document.getElementById("checkoutForm");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName")?.value.trim() ||
            document.getElementById("fullname")?.value.trim() ||
            "";

        const phone =
            document.getElementById("customerPhone")?.value.trim() ||
            "";

        const customerEmail =
            document.getElementById("customerEmail")?.value.trim() ||
            "";

        const address =
            document.getElementById("customerAddress")?.value.trim() ||
            document.getElementById("address")?.value.trim() ||
            "";

        const orderNotes =
            document.getElementById("orderNotes")?.value.trim() ||
            document.getElementById("notes")?.value.trim() ||
            "";

        const checkoutMessage =
            document.getElementById("checkoutMessage");

        const cart = getCart();

        // التأكد من وجود وجبات في السلة
        if (cart.length === 0) {

            if (checkoutMessage) {

                checkoutMessage.textContent =
                    "السلة فارغة، أضيفي وجبات أولاً.";

            }

            return;

        }

        // التحقق من رقم الهاتف
        if (!/^059\d{7}$/.test(phone)) {

            if (checkoutMessage) {

                checkoutMessage.textContent =
                    "رقم الهاتف غير صحيح. يجب أن يبدأ بـ 059 ويتكون من 10 أرقام.";

            }

            document.getElementById("customerPhone")?.focus();

            return;

        }

        // حساب إجمالي الطلب
        const total = cart.reduce(function (sum, item) {

            return sum +
                Number(item.price) * Number(item.quantity);

        }, 0);

        const orders = getOrders();

        // إنشاء الطلب الجديد
        const newOrder = {

            id: Date.now(),

            customerName: customerName,

            phone: phone,

            email: customerEmail,

            address: address,

            notes: orderNotes,

            items: cart,

            total: total,

            status: "تم استلام الطلب",

            date: new Date().toLocaleString("ar")

        };

        // إضافة الطلب إلى السجل
        orders.push(newOrder);

        saveOrders(orders);

        // تفريغ السلة بعد تأكيد الطلب
        localStorage.removeItem("cart");

        if (checkoutMessage) {

            checkoutMessage.textContent =
                "تم تأكيد طلبك بنجاح. شكراً لاستخدامك عالطريق.";

        }

        checkoutForm.reset();

        // تحديث السلة وسجل الطلبات
        displayCart();

        displayOrderHistory();

    });

}


/* =========================================
   20. البحث والتصنيف في المطاعم
========================================= */

const restaurantSearch =
    document.getElementById("restaurantSearch");

const restaurantFilterButtons =
    document.querySelectorAll(".filter-btn");

const restaurantsGrid =
    document.getElementById("restaurantsGrid");

const noRestaurants =
    document.getElementById("noRestaurants");

let selectedCategory = "all";


function filterRestaurants() {

    if (!restaurantsGrid) {
        return;
    }

    const searchValue = restaurantSearch
        ? restaurantSearch.value.trim().toLowerCase()
        : "";

    const restaurantCards =
        restaurantsGrid.querySelectorAll(".restaurant-card");

    let visibleCount = 0;

    restaurantCards.forEach(function (card) {

        const cardText =
            card.textContent.toLowerCase();

        const cardCategory =
            card.dataset.category || "";

        const matchesSearch =
            cardText.includes(searchValue);

        // السماح بالقيم all والكل للتصنيف العام
        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === "الكل" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    if (noRestaurants) {

        noRestaurants.hidden = visibleCount > 0;

    }

}


// تشغيل البحث
if (restaurantSearch) {

    restaurantSearch.addEventListener("input", function () {

        filterRestaurants();

    });

}


// تشغيل أزرار التصنيف
restaurantFilterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedCategory =
            this.dataset.category || "all";

        restaurantFilterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        filterRestaurants();

    });

});


/* =========================================
   21. قائمة الهاتف
========================================= */

const menuToggle =
    document.getElementById("menuToggle");

const mainNav =
    document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        const isOpen =
            mainNav.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });

}


/* =========================================
   22. تشغيل الوظائف عند فتح الصفحة
========================================= */

// تحديث السلة
displayCart();

// تحديث سجل الطلبات
displayOrderHistory();


// عرض الوجبات عند فتح صفحة قائمة الطعام
if (restaurantSelect) {

    const initialRestaurant =
        restaurantSelect.value;

    if (initialRestaurant) {

        displayRestaurantLogo(initialRestaurant);

        displayMeals(initialRestaurant);

    } else {

        displayRestaurantLogo("");

        if (menuGrid) {

            menuGrid.innerHTML = "";

        }

        if (noMeals) {

            noMeals.hidden = true;

        }

    }

}


// تشغيل البحث والتصنيف عند فتح صفحة المطاعم
if (restaurantsGrid) {

    filterRestaurants();

}