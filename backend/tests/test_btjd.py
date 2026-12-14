from app.services.btjd import bjd_to_btjd, btjd_to_bjd


def test_roundtrip():
    assert bjd_to_btjd(2459000.5) == 2000.5
    assert btjd_to_bjd(2000.5) == 2459000.5
