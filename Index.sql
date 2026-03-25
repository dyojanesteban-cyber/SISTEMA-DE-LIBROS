1. Select * from usuarios;

2. Select nombre, correo from usuarios;

3. Select * from usuarios where nombre = 'Juan';

4. Select * from usuarios where rol = 'admin';

5. Select count(*) from usuarios;

6. Select * from usuarios order by nombre;

7. Select * from usuarios limit 5;

8. Select distinct rol from usuarios;

9. Select * from usuarios where correo like '%mail.com';

10. Insert into usuarios (nombrem correo, rol)
Values ('Ana', 'ana@mail.com', 'usuario');

11. Insert into usuarios(nombre, correo, rol)
Values ('Luis', 'luis@mail.com', 'admin');

12. Update usuarios set rol = 'admin' where id = 1;

13. Update usuarios set rol = 'admin' where id = 2;

14. Delete from usuarios where id = 3;

15. Delete from usuarios where rol = 'usuario';

16. Select * from usuarios where id > 5;

17. Select * from usuarios where nombre like 'J%';

18. Select * from usuarios where correo is not null;

19. Select * from usuarios order by id desc;

20. Select nombre from usuarios where rol != 'admin';