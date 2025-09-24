#pragma once
#include <Arduino.h>

#pragma pack(push, 1)
struct SensorData
{
    int32_t time;
    int32_t count;
    bool gps;
    bool sd;
    int32_t voltage;
    int32_t val_f[6];
};
#pragma pack(pop)

class UARTHandler
{
public:
    UARTHandler(HardwareSerial &serial = Serial1, uint32_t baud = 115200);

    void begin();
    int available();
    int readBytes(uint8_t *buf, size_t maxlen);
    size_t write(const uint8_t *buf, size_t len);
    size_t write(const String &s);

private:
    HardwareSerial &port;
    uint32_t baudrate;
};
