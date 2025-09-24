#include "UARTHandler.h"

UARTHandler::UARTHandler(HardwareSerial &serial, uint32_t baud)
    : port(serial), baudrate(baud) {}

void UARTHandler::begin()
{
    port.begin(baudrate);
}

int UARTHandler::available()
{
    return port.available();
}

int UARTHandler::readBytes(uint8_t *buf, size_t maxlen)
{
    return port.readBytes(buf, maxlen);
}

size_t UARTHandler::write(const uint8_t *buf, size_t len)
{
    return port.write(buf, len);
}

size_t UARTHandler::write(const String &s)
{
    return port.write((const uint8_t *)s.c_str(), s.length());
}
