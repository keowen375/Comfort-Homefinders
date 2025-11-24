from django.http import JsonResponse


def chat(request):
    """Simple mock chat endpoint for local development.

    Accepts a GET param `q` or POST JSON { "q": "..." } and returns a mocked reply.
    """
    q = ''
    if request.method == 'POST':
        try:
            import json

            body = json.loads(request.body)
            q = body.get('q', '')
        except Exception:
            q = ''
    else:
        q = request.GET.get('q', '')

    reply = {
        'input': q,
        'reply': "(mock) I received your message: '" + q + "'",
    }
    return JsonResponse(reply)
