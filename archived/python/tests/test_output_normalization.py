import json


def test_router_strips_thinking_wrapper():
    import lada_ai_router as r

    text = "Thinking... hidden ...done thinking.\nHello"
    assert r._normalize_model_output(text) == "Hello"


def test_router_translates_action_json():
    import lada_ai_router as r

    payload = {"action": "left_click", "coordinate": [1, 2]}
    assert r._normalize_model_output(json.dumps(payload)) == "Planned action: left click at (1, 2)."


def test_router_does_not_translate_random_json():
    import lada_ai_router as r

    payload = {"foo": "bar"}
    assert r._normalize_model_output(json.dumps(payload)) == json.dumps(payload)


def test_shim_translates_action_json():
    import lada_copilot_shim as s

    payload = {"action": "type", "text": "hello"}
    assert s._normalize_model_output(json.dumps(payload)) == 'Planned action: type "hello".'
