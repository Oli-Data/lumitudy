#include "planner.hpp"

bool session_fits(int available_minutes, int session_minutes){
    return session_minutes > 0 && session_minutes <= available_minutes;

}