SAFE_LINE_Y = 300


def detect_intrusion(person_y):
    if person_y > SAFE_LINE_Y:
        return True

    return False