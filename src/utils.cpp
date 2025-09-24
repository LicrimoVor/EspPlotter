#include "Arduino.h"
#include "UARTHandler.h"

bool parseSensorData(const String &line, SensorData &data)
{
    char buf[64];
    line.toCharArray(buf, sizeof(buf));

    char *token = strtok(buf, ";");
    int idx = 0;
    while (token != nullptr)
    {
        idx++;
        token = strtok(nullptr, ";");
    }

    int sepIndex[11];
    int sepCount = 0;
    for (uint i = 0; i < line.length(); i++)
    {
        if (line[i] == ';')
        {
            sepIndex[sepCount++] = i;
            if (sepCount >= 10)
                break;
        }
    }
    if (sepCount != 10)
        return false;

    data.time = line.substring(0, sepIndex[0]).toInt();
    data.count = line.substring(sepIndex[1] + 1, sepIndex[2]).toInt();
    data.gps = line.substring(sepIndex[2] + 1, sepIndex[3]).toInt() != 0;
    data.sd = line.substring(sepIndex[3] + 1, sepIndex[4]).toInt() != 0;
    data.voltage = line.substring(sepIndex[4] + 1, sepIndex[5]).toFloat();
    for (int i = 0; i < 6; i++)
    {
        int start = sepIndex[4 + i] + 1;
        int end = (i < 5) ? sepIndex[5 + i] : line.length();
        data.val_f[i] = line.substring(start, end).toFloat();
    }

    return true;
}