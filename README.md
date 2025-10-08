# 🚗 Car Simulator Project

**Developer:** Gökcen Guldogan
---

## 🧩 Project Description

This is a **car simulator project** developed to practice working with JavaScript objects and methods.  
The simulator allows users to create a virtual car and perform actions such as refueling, checking the price, and driving.  

It demonstrates how an object can maintain and update its internal state through method calls.

---

## ⚙️ Technical Requirements

### **A. Main Function: `carSimulator`**
- Takes **4 parameters:** `brand`, `model`, `kilometers`, and `price`
- Creates a new car object using these parameters
- The fuel tank (`depo`) starts **half full (50 liters)**

---

### **B. Object Methods**

#### ✅ `getPrice` Method
- Returns a message showing the current market value of the car.

#### ✅ `refuel` Method
- **Parameter:** Amount of fuel to add  
- Refills the fuel tank  
- The tank cannot exceed **100 liters**  
- Returns a message showing the updated fuel level

#### ✅ `drive` Method
- **Parameter:** Distance to drive (in kilometers)  
- Increases the car’s total kilometers  
- For every **100 km** driven:
  - **Consumes 5 liters of fuel**
  - **Decreases the car’s value by 50 TL**
- Returns a message showing the updated mileage and current fuel level.

---

## 🧠 Example Usage

```javascript
const simulator = carSimulator('Toyota', 'Corolla', 40000, 1200000);

simulator.getPrice();
// Returns: "The current market value of the car is 1200000 TL."

simulator.refuel(20);
// Returns: "The fuel tank is now 70% full."

simulator.refuel(120);
// Returns: "The fuel tank is 100% full."

simulator.drive(100);
// Returns: "The current mileage is 40100 km."
// and the new price becomes 1199950 TL.
