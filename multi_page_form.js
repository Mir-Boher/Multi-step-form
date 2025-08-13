const nextBtns = document.querySelectorAll(".next-btn");
const prevBtns = document.querySelectorAll(".prev-btn");
const pages = document.querySelectorAll(".page");
const progressBar = document.querySelectorAll(".step-num");
const yearly = document.querySelector(".yearly");
const monthly = document.querySelector(".monthly");
const twoMonthsFree = document.querySelectorAll(".two-months");
const checkBox = document.getElementById("check-box");
const yearlyBill = document.querySelectorAll(".bill");
const checkBoxPrice = document.querySelectorAll(".checkbox-price");
const optionBoxes = document.querySelectorAll(".option-box");
const checkoutPlan = document.getElementById("checkout-plan");
const subscriptionPrice = document.getElementById("subscription-price");
const addOnsCheckboxes = document.querySelectorAll(".page3-checkbox");
const confirmBtn = document.getElementById("confirm-btn");
const finalPrice = document.querySelector(".final-bill");
const finalText = document.querySelector(".total-per-month");
const changePage = document.querySelector(".change");
const checkoutListContainer = document.querySelector(
  ".checkout-list-container"
);

// Edits
let currentPageIndex = 0;
let currentProgressBarNum = 0;
let selectedYearlyBill = 0;
let selectedPlanType = "Arcade";
let plan = "Monthly";
let planTypeText = "";
let totalPrice = 0;
let container;
let page = 0;
let checkBoxItems;
let checkBoxId;
const dynamicItemsMap = new Map(); // Stores checked items references                                         
checkoutPlan.textContent = "Please select a plan!";
subscriptionPrice.textContent = "$0";
changePage.style.display = "none";

//****************** Event listeners *****************/
nextBtns.forEach((btn) => btn.addEventListener("click", nextPage));
prevBtns.forEach((btn) => btn.addEventListener("click", prevPage));
changePage.addEventListener("click", secondPage); // To change the page to second page 
checkBox.addEventListener("change", function () { // Changes the state of toggle switch 
  if (this.checked) {
    checkedCheckbox();
  } else {
    UncheckedCheckbox();
  }
});

//****************** Functions *****************/

optionBoxes.forEach((optionBox) => {
  optionBox.addEventListener("click", () => {
    totalPrice -= selectedYearlyBill;
    changePage.style.display = "block";
    optionBoxes.forEach((box) => box.classList.remove("option-box-active"));
    optionBox.classList.add("option-box-active");
    const billElement = optionBox.querySelector(".bill");
    const planElement = optionBox.querySelector(".type");
    selectedPlanType = planElement.textContent;
    const billText = billElement.textContent.trim();
    const yearlyBill = parseFloat(billText.match(/\d+/)[0]);
    selectedYearlyBill = yearlyBill;
    totalPrice += selectedYearlyBill;
    finalPrice.textContent = `+$${totalPrice}${planTypeText}`;
    console.log(selectedPlanType, totalPrice);
    checkoutPlan.textContent = `${selectedPlanType} (${plan})`;
    subscriptionPrice.textContent = `${billText}`;
  });
});

addOnsCheckboxes.forEach((checkBox, index) => {
  checkBox.addEventListener("change", function () {
    const price = parseFloat(checkBox.getAttribute("data-price"));
    const containerID = this.getAttribute("data-container");
    container = document.getElementById(containerID);
    const checkboxLabel = container.querySelector(".type-info h4").textContent;
    const checkboxBucks =
      container.querySelector(".checkbox-price").textContent;
    checkBoxId = `checkbox_${index}`;
    if (this.checked) {
      checkBox.setAttribute("id", checkBoxId);
      checkBoxItems = document.createElement("div");
      checkBoxItems.classList.add("checkout-list");
      checkBoxItems.innerHTML = `<p class="heading">${checkboxLabel}</p>
      <div class="price">${checkboxBucks}</div>`;
      checkoutListContainer.appendChild(checkBoxItems);
      container.classList.add("checkboxes-active");
      totalPrice += price;
      finalPrice.textContent = `+$${totalPrice}${planTypeText}`;

      dynamicItemsMap.set(checkBoxId, checkBoxItems);
      console.log("Dynamic ID:", checkBoxId, checkBoxItems);
    } else {
      const dynamicContentToRemove = dynamicItemsMap.get(checkBoxId);
      console.log(dynamicContentToRemove);
      if (dynamicContentToRemove) {
        dynamicContentToRemove.remove();
        dynamicItemsMap.delete(checkBoxId);
      }
      container.classList.remove("checkboxes-active");
      totalPrice -= price;
      finalPrice.textContent = `+$${totalPrice}${planTypeText}`;
    }
  });
});

// When toggle switch is checked
function checkedCheckbox() {
  finalText.textContent = "Total (per year)";
  plan = "Yearly";
  planTypeText = "/yr";
  resetPlan();
  twoMonthsFree.forEach((twoMonth) => (twoMonth.style.display = "block"));
  monthly.classList.remove("active-color");
  yearly.classList.add("active-color");
  yearlyBill.forEach((element, index) => { // Switch plan prices
    let arr = [9, 12, 15];
    element.textContent = `$${arr[index] * 10}/yr`;
  });
  checkBoxPrice.forEach((element, index) => { // Switch adds-on prices 
    let arr = [1, 2, 2];
    element.textContent = `+$${arr[index] * 10}/yr`;
  });
  addOnsCheckboxes.forEach((checkbox, index) => { // This helps to grab the price from "data-price" attribute
    if (index === addOnsCheckboxes.length - 1) {
      checkbox.setAttribute("data-price", 20); // To set the last attribute to "20"
    } else {
      checkbox.setAttribute("data-price", (index + 1) * 10); 
    }
  });
}

// This resets the toggle switch to default
function resetPlan() {
  const checkoutListItems = document.querySelectorAll(".checkout-list");
  checkoutListItems.forEach((item) => {
    item.remove();
  });
  totalPrice -= selectedYearlyBill;
  selectedYearlyBill = 0;
  selectedPlanType = "Arcade";
  totalPrice = 0;
  finalPrice.textContent = `+$${totalPrice}${planTypeText}`;
  optionBoxes.forEach((box) => box.classList.remove("option-box-active"));
  checkoutPlan.textContent = `${selectedPlanType} (${plan})`;
  const activeContainers = document.querySelectorAll(".checkboxes-active");
  activeContainers.forEach((container) => {
    container.classList.remove("checkboxes-active");
  });
  addOnsCheckboxes.forEach((checkbox) => {
    checkbox.checked = false;
  });
  checkoutPlan.textContent = "Please select a plan!";
  subscriptionPrice.textContent = "$0";
  changePage.style.display = "none";
}

// When toggle switch is unchecked
function UncheckedCheckbox() {
  finalText.textContent = "Total (per month)";
  plan = "Monthly";
  planTypeText = "/mo";
  console.log("hi unchecked");
  resetPlan();
  twoMonthsFree.forEach((twoMonth) => (twoMonth.style.display = "none"));
  monthly.classList.add("active-color");
  yearly.classList.remove("active-color");
  yearlyBill.forEach((element, index) => {
    let arr = [90, 120, 150];
    element.textContent = `$${arr[index] / 10}/mo`;
  });
  checkBoxPrice.forEach((element, index) => {
    let arr = [10, 20, 20];
    element.textContent = `+$${arr[index] / 10}/mo`;
  });
  addOnsCheckboxes.forEach((checkbox, index) => {
    if (index === addOnsCheckboxes.length - 1) {
      checkbox.setAttribute("data-price", 2);
    } else {
      checkbox.setAttribute("data-price", index + 1);
    }
  });
}

// To display the current Page
function showPage(pageIndex) {
  pages.forEach((page) => (page.style.display = "none"));
  if (pageIndex == 4) {
    pages[pageIndex].style.display = "block";
  } else {
    pages[pageIndex].style.display = "flex";
  }
  currentPageIndex = pageIndex;
}

// To update the progress state
function updateProgress(increment) {
  progressBar.forEach((barNum) => barNum.classList.remove("active-num"));
  if (increment) {
    currentProgressBarNum++;
  } else {
    currentProgressBarNum--;
  }
  progressBar[currentProgressBarNum].classList.add("active-num");
}

// To display next page
function nextPage(event) {
  event.preventDefault();
  const inputFields = pages[currentPageIndex].querySelectorAll("input");
  let isValid = true;
  inputFields.forEach((inputField) => {
    if (inputField.value.trim() === "") {
      isValid = false;
      return;
    }
  });
  if (!isValid) {
    // Alert or handle validation error
    return;
  }
  if (currentPageIndex < pages.length - 1) {
    showPage(currentPageIndex + 1);
    updateProgress(true);
  }
}

// To display previous page
function prevPage(event) {
  event.preventDefault();
  if (currentPageIndex > 0) {
    showPage(currentPageIndex - 1);
    updateProgress(false);
  }
}

// Shows the second page
function secondPage() { 
  page++; // Increment to show the second page 
  showPage(page);
  currentProgressBarNum = 0; // Set the progress bar state according to the page
  updateProgress(true);
  page--; // Set it back to default 
} 

// show the first page initially
showPage(page);
