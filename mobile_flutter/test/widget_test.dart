import 'package:arvore_de_guerra_cmc/models.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('hashQuestionText produces stable q_ prefix hash', () {
    final h1 = hashQuestionText('  Questão Teste  ');
    final h2 = hashQuestionText('questão teste');
    expect(h1, equals(h2));
    expect(h1.startsWith('q_'), isTrue);
  });

  test('getLevelInfo computes patent progression', () {
    expect(getLevelInfo(0).current.level, equals(1));
    expect(getLevelInfo(200).current.level, equals(2));
    expect(getLevelInfo(5000).current.level, equals(7));
  });
}
