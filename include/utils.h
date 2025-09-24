#pragma once
#include "Arduino.h"
#include "UARTHandler.h"

bool parseSensorData(const String &data, SensorData &sensorData);