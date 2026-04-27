// ==========================================================
// 1. BASIC PRIMITIVE TYPE ANNOTATIONS
// Explicitly defining what datatype each variable can store.
// TypeScript will now prevent wrong assignments later.
// ==========================================================
let id: number = 5;
let company: string = "SpaceX";
let isPublished: boolean = true;

// Array containing only numbers
let ids: number[] = [1, 2, 3];

// 'any' disables TypeScript safety -> avoid in serious projects
let x: any = "anything";
let xArr: any[] = [1, "2", true];

// ==========================================================
// 2. FUNCTION PARAMETER + RETURN TYPE ANNOTATION
// Parameters a and b must be numbers
// Function must return a number
// ==========================================================
const concatenateValues = (a: number, b: number): number => {
  return a + b;
};

console.log(concatenateValues(5, 10));

// ==========================================================
// 3. INTERFACE = OBJECT CONTRACT / BLUEPRINT
// Any object using this interface must follow this exact shape.
// age? -> optional property
// greet(...) -> object must contain this method
// ==========================================================
interface UserInterface {
  id: number;
  name: string;
  alive: boolean;
  age?: number;
  greet(message: string): void;
}

// This object must satisfy all rules from UserInterface
const User: UserInterface = {
  id: 32,
  name: "Emma",
  alive: true,
  age: 22,

  // Method implementation
  greet(message) {
    console.log(message);
  },
};

// ==========================================================
// 4. TYPE NARROWING USING typeof
// Since age is optional, TypeScript treats User.age as:
// number | undefined
// So we safely check if age actually exists before using it.
// typeof always compares against strings like "number"
// ==========================================================
if (typeof User.age !== "number") {
  console.log("Age's not defined");
} else {
  console.log(User.name + "'s age is " + User.age);
  User.greet(User.name + " the function is working");
}

// ==========================================================
// 5. UNION TYPE ( | )
// Means variable can hold ONE OF multiple allowed datatypes.
// Here IDField can be either string OR number.
// ==========================================================
type IDField = string | number;

function printID(id: IDField): void {
  console.log(id);
}

printID(233);
printID("ID is here");

// ==========================================================
// 6. INTERSECTION TYPE ( & )
// Means combine multiple interfaces/types together.
// Final type must contain EVERYTHING from both sides.
// ==========================================================
interface BasicDetails {
  name: string;
  age: number;
}

interface SchoolDetails {
  schoolName: string;
  schoolYearAdmitted: number;
}

// Details now contains all properties from both interfaces
type Details = BasicDetails & SchoolDetails;

const details: Details = {
  name: "Aaron",
  age: 18,
  schoolName: "International",
  schoolYearAdmitted: 1999,
};

console.log(
  "School details are : " +
    details.name +
    " " +
    details.age +
    " " +
    details.schoolName +
    " " +
    details.schoolYearAdmitted,
);

// ==========================================================
// 7. ENUMS = FIXED PREDEFINED CONSTANT VALUES
// Useful when only limited named values should be allowed.
// Better than manually typing strings repeatedly.
// ==========================================================

// String enum -> stores readable string values
enum LoginError {
  UNAUTH = "Unauthorized",
  NOUSER = "No user is here",
}

// Numeric enum -> auto assigns 0,1,2...
enum Error {
  UNAUTH,
  NOUSER,
}

// Function only accepts values from LoginError enum
const enumPrint = (errorMessage: LoginError) => {
  console.log(errorMessage);
};

enumPrint(LoginError.NOUSER);

// ==========================================================
// 8. GENERIC CLASS
// <T> means datatype placeholder.
// This class can store strings, numbers, booleans, objects etc.
// while keeping type safety.
// Better than using 'any' because TS still remembers datatype.
// ==========================================================
class StorageContainer<T> {
  // Private means accessible only inside class methods
  private contents: T[];

  constructor() {
    this.contents = [];
  }

  // Add an item of datatype T into storage
  addItem(item: T): void {
    this.contents.push(item);
  }

  // Return item at given index
  // Might return undefined if index doesn't exist
  getItem(idx: number): T | undefined {
    return this.contents[idx];
  }
}

// Creating a string-only storage container
const stringStorage = new StorageContainer<string>();
stringStorage.addItem("First string");
stringStorage.addItem("Second string");
console.log("Firstmost item is " + stringStorage.getItem(0));

// Creating a number-only storage container
const numberStorage = new StorageContainer<number>();
numberStorage.addItem(5);
numberStorage.addItem(3);
console.log("First item is " + numberStorage.getItem(0));

// ==========================================================
// 9. READONLY PROPERTIES
// readonly means value can only be assigned once during object creation.
// After object is created, readonly fields cannot be modified.
// Useful for constants like IDs, join dates, creation timestamps.
// ==========================================================
interface Employee {
  readonly startDate: Date;
  readonly age: number;
  name: string;
}

const employee: Employee = {
  startDate: new Date(),
  age: 38,
  name: "Anton",
};

console.log(employee.name);
console.log(employee.startDate);

// Allowed because name is mutable
employee.name = "Arthur";

console.log(
  "Name changed, because it's not a readonly property " + employee.name,
);

// NOT ALLOWED:
// employee.age = 50;
// employee.startDate = new Date();
