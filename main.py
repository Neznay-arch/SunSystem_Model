import pygame
import math

# Инициализация Pygame
pygame.init()

# Константы
WIDTH, HEIGHT = 1000, 800
CENTER_X, CENTER_Y = WIDTH // 2, HEIGHT // 2
FPS = 60

# Цвета (R, G, B)
BLACK = (0, 0, 0)
YELLOW = (255, 255, 0)
BLUE = (100, 149, 237)
RED = (188, 39, 50)
ORANGE = (255, 165, 0)
LIGHT_BLUE = (173, 216, 230)
BROWN = (139, 69, 19)
PALE_YELLOW = (255, 230, 150)
CYAN = (0, 191, 255)
DARK_BLUE = (0, 0, 139)
WHITE = (255, 255, 255)

# Настройка экрана
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("2D Модель Солнечной Системы")
clock = pygame.time.Clock()

class Planet:
    def __init__(self, name, distance, size, color, speed):
        """
        name: имя планеты
        distance: расстояние от солнца (в пикселях)
        size: радиус планеты (в пикселях)
        color: цвет планеты
        speed: орбитальная скорость
        """
        self.name = name
        self.distance = distance
        self.size = size
        self.color = color
        self.speed = speed
        self.angle = 0  # Начальный угол в радианах

    def update(self):
        # Обновление угла позиции планеты
        self.angle += self.speed

    def draw(self, surface):
        # Вычисление координат планеты
        x = CENTER_X + self.distance * math.cos(self.angle)
        y = CENTER_Y + self.distance * math.sin(self.angle)
        
        # Рисуем орбиту
        pygame.draw.circle(surface, WHITE, (CENTER_X, CENTER_Y), self.distance, 1)
        
        # Рисуем планету
        pygame.draw.circle(surface, self.color, (int(x), int(y)), self.size)

def main():
    running = True
    
    # Создание планет
    # Параметры: имя, расстояние, размер, цвет, скорость
    planets = [
        Planet("Меркурий", 60, 4, BROWN, 0.04),
        Planet("Венера", 90, 7, PALE_YELLOW, 0.03),
        Planet("Земля", 130, 8, BLUE, 0.02),
        Planet("Марс", 170, 6, RED, 0.016),
        Planet("Юпитер", 240, 18, ORANGE, 0.01),
        Planet("Сатурн", 310, 15, LIGHT_BLUE, 0.008),
        Planet("Уран", 370, 10, CYAN, 0.006),
        Planet("Нептун", 420, 10, DARK_BLUE, 0.004),
    ]

    font = pygame.font.SysFont('Arial', 16)

    while running:
        clock.tick(FPS)
        screen.fill(BLACK)

        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        # Рисуем Солнце
        pygame.draw.circle(screen, YELLOW, (CENTER_X, CENTER_Y), 25)

        # Обновляем и рисуем планеты
        for planet in planets:
            planet.update()
            planet.draw(screen)
            
            # Отображение имени планеты
            x = CENTER_X + planet.distance * math.cos(planet.angle)
            y = CENTER_Y + planet.distance * math.sin(planet.angle)
            text = font.render(planet.name, True, WHITE)
            screen.blit(text, (x + 10, y - 10))

        pygame.display.flip()

    pygame.quit()

if __name__ == "__main__":
    main()
