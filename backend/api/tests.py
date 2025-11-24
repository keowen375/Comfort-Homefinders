from django.test import Client, TestCase


class ApiTests(TestCase):
    def setUp(self):
        self.client = Client()

    def test_chat_get(self):
        resp = self.client.get('/api/chat/', {'q': 'hello'})
        assert resp.status_code == 200
        data = resp.json()
        assert data['input'] == 'hello'
        assert 'reply' in data

    def test_chat_post(self):
        resp = self.client.post('/api/chat/', data={'q': 'hey'}, content_type='application/json')
        assert resp.status_code == 200
        data = resp.json()
        assert data['input'] == 'hey'
        assert 'reply' in data
