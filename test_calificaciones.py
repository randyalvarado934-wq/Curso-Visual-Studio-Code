from calificaciones import promedio, aprobo

def test_promedio():
    assert promedio(8, 10) == 9

def test_resultado():
    assert promedio(5, 15) == 10

def test_aprobo():
    assert aprobo(8) == "Aprobado"

def test_Reprobado():
    assert aprobo(5) == "Reprobado"