int sensorPin = A0; // Soil sensor pin
int motorPin = 13;  // Relay for motor

void setup() {
  Serial.begin(9600);
  pinMode(motorPin, OUTPUT);
}

void loop() {
  int sensorValue = analogRead(sensorPin);
  // Reading ko percentage (0-100) mein convert karna
  int moisturePercent = map(sensorValue, 1023, 0, 0, 100); 

  // Python ko data bhejna
  Serial.println(moisturePercent); 
  
  delay(2000); // Har 2 second mein read karega
}